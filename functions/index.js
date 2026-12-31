const {onCall, HttpsError} = require('firebase-functions/v2/https');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore, FieldValue} = require('firebase-admin/firestore');
initializeApp();
const db=getFirestore();
exports.approveOrder=onCall(async request=>{
  if(!request.auth || request.auth.token.admin!==true) throw new HttpsError('permission-denied','Admin access required.');
  const orderId=String(request.data.orderId||'');
  if(!orderId) throw new HttpsError('invalid-argument','orderId is required.');
  const ref=db.collection('orders').doc(orderId);
  await db.runTransaction(async tx=>{
    const snap=await tx.get(ref); if(!snap.exists) throw new HttpsError('not-found','Order not found.');
    const order=snap.data(); if(order.status==='approved') return;
    if(order.status!=='pending') throw new HttpsError('failed-precondition','Order is not pending.');
    tx.update(ref,{status:'approved',approvedAt:FieldValue.serverTimestamp(),approvedBy:request.auth.uid});
    const ids=order.courseId==='combo'?['aangan','haveli','night']:[order.courseId];
    for (const courseId of ids) {
      const names={aangan:'Aangan Style',haveli:'Laal Haveli Style',night:'Night Story Style'};
      tx.set(db.collection('users').doc(order.uid).collection('courses').doc(courseId),{active:true,courseId,courseName:names[courseId],orderId,approvedAt:FieldValue.serverTimestamp()});
    }
  });
  return {ok:true};
});
