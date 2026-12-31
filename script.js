(() => {
  const $ = id => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();
  if (!window.FIREBASE_CONFIG || window.FIREBASE_CONFIG.apiKey === 'PASTE_API_KEY') {
    $('auth-message').textContent = 'Setup required: add your Firebase Web App configuration in firebase-config.js, then reload.';
    document.querySelectorAll('.buy').forEach(b => b.addEventListener('click', () => alert('First configure Firebase in firebase-config.js.')));
    return;
  }
  firebase.initializeApp(window.FIREBASE_CONFIG);
  const auth = firebase.auth(), db = firebase.firestore(), storage = firebase.storage(), functions = firebase.functions();
  let selected = null, confirmation = null;
  const paymentInfo = window.PAYMENT_INFO || {};
  function renderPaymentInfo(){ const method=$('pay-method').value, info=paymentInfo[method]||{}; $('payment-instructions').textContent=info.instructions||'Add your merchant instructions in payment-info.js.'; const qr=$('payment-qr'); if(info.qr){qr.src=info.qr;qr.classList.remove('hidden');}else{qr.removeAttribute('src');qr.classList.add('hidden');} }
  $('pay-method').addEventListener('change',renderPaymentInfo); renderPaymentInfo();
  const msg = (id, text, cls='') => { $(id).textContent = text; $(id).className = 'hint ' + cls; };
  const courseNames = {aangan:'Aangan Style',haveli:'Laal Haveli Style',night:'Night Story Style',combo:'All three styles'};
  document.querySelectorAll('.buy').forEach(b => b.addEventListener('click', () => {
    if (!auth.currentUser) { $('account').scrollIntoView({behavior:'smooth'}); msg('auth-message','Please sign in first.'); return; }
    selected = {courseId:b.dataset.course, courseName:courseNames[b.dataset.course], price:Number(b.dataset.price)};
    $('selected-course').textContent = selected.courseName; $('selected-price').textContent = '₹' + selected.price;
    $('checkout').classList.remove('hidden'); $('checkout').scrollIntoView({behavior:'smooth'});
  }));
  $('cancel-order').onclick = () => $('checkout').classList.add('hidden');
  $('email-login').onclick = async () => { try { await auth.signInWithEmailAndPassword($('email').value.trim(), $('password').value); msg('auth-message','Login successful.','success'); } catch(e){msg('auth-message',e.message,'danger');} };
  $('email-signup').onclick = async () => { try { await auth.createUserWithEmailAndPassword($('email').value.trim(), $('password').value); msg('auth-message','Account created.','success'); } catch(e){msg('auth-message',e.message,'danger');} };
  $('send-otp').onclick = async () => { try { if (!window.recaptchaVerifier) window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container',{size:'normal'}); const verifier = window.recaptchaVerifier; confirmation = await auth.signInWithPhoneNumber($('phone').value.trim(),verifier); msg('auth-message','OTP sent. Enter the code below.','success'); } catch(e){msg('auth-message',e.message,'danger');} };
  $('verify-otp').onclick = async () => { try { if(!confirmation) throw new Error('First request an OTP.'); await confirmation.confirm($('otp').value.trim()); msg('auth-message','Phone verified and signed in.','success'); } catch(e){msg('auth-message',e.message,'danger');} };
  $('logout').onclick = () => auth.signOut();
  $('submit-order').onclick = async () => {
    try {
      const user = auth.currentUser; if(!user || !selected) throw new Error('Sign in and select a course first.');
      const ref = $('transaction-ref').value.trim(); if(ref.length < 4) throw new Error('Enter a valid transaction reference.');
      const orderRef = db.collection('orders').doc();
      let proofPath = '';
      const file = $('proof-file').files[0];
      if(file){ if(file.size > 5*1024*1024) throw new Error('Screenshot must be 5 MB or smaller.'); proofPath = `payment-proofs/${user.uid}/${orderRef.id}/${file.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`; await storage.ref(proofPath).put(file); }
      await orderRef.set({uid:user.uid,email:user.email||'',phone:user.phoneNumber||'',courseId:selected.courseId,courseName:selected.courseName,price:selected.price,currency:'NPR',paymentMethod:$('pay-method').value,transactionRef:ref,proofPath,status:'pending',createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      msg('order-message','Request submitted. Your course will unlock after the admin verifies payment.','success'); $('transaction-ref').value=''; $('proof-file').value='';
    } catch(e){msg('order-message',e.message,'danger');}
  };
  async function loadCourses(){ const u=auth.currentUser; if(!u)return; const snap=await db.collection('users').doc(u.uid).collection('courses').where('active','==',true).get(); const box=$('course-list'); box.innerHTML=''; if(snap.empty){box.textContent='No approved courses yet.';return;} snap.forEach(doc=>{const d=doc.data();const div=document.createElement('div');div.className='panel-card';const h=document.createElement('h3');h.textContent=d.courseName||doc.id;const p=document.createElement('p');p.textContent='Access approved';p.className='success';div.append(h,p);const a=document.createElement('button');a.className='btn primary';a.textContent='Download course ZIP';a.onclick=async()=>{try{const url=await storage.ref(`courses/${doc.id}/course.zip`).getDownloadURL();window.open(url,'_blank','noopener');}catch(e){alert('Course file is not uploaded yet. Ask the administrator.');}};div.append(a);box.append(div);}); }
  $('refresh-courses').onclick=loadCourses;
  $('load-orders').onclick=async()=>{try{const token=await auth.currentUser.getIdTokenResult(true);if(!token.claims.admin)throw new Error('This account is not an admin account.');const snap=await db.collection('orders').orderBy('createdAt','desc').limit(100).get();const box=$('admin-orders');box.innerHTML='';if(snap.empty){box.textContent='No orders yet.';return;}snap.forEach(doc=>{const d=doc.data(),div=document.createElement('div');div.className='admin-order';const title=document.createElement('b');title.textContent=`${d.courseName} — NPR ${d.price}`;const info=document.createElement('p');info.textContent=`${d.email||d.phone||d.uid} | ${d.paymentMethod} | Ref: ${d.transactionRef} | ${d.status}`;div.append(title,info);if(d.proofPath){const a=document.createElement('a');a.href='#';a.textContent='View payment screenshot';a.onclick=async ev=>{ev.preventDefault();const url=await storage.ref(d.proofPath).getDownloadURL();window.open(url,'_blank','noopener');};div.append(a);}if(d.status==='pending'){const btn=document.createElement('button');btn.className='btn primary';btn.textContent='Approve verified payment';btn.onclick=async()=>{btn.disabled=true;try{await functions.httpsCallable('approveOrder')({orderId:doc.id});btn.textContent='Approved';await $('load-orders').click();}catch(e){btn.disabled=false;alert(e.message);}};div.append(btn);}box.append(div);});}catch(e){msg('admin-orders',e.message,'danger');}};
  auth.onAuthStateChanged(async user=>{ $('signed-in').classList.toggle('hidden',!user); $('checkout').classList.add('hidden'); $('admin').classList.add('hidden'); if(user){$('user-label').textContent=user.email||user.phoneNumber||user.uid;try{const token=await user.getIdTokenResult(true);if(token.claims.admin)$('admin').classList.remove('hidden');}catch(e){} await loadCourses();}else{$('course-list').textContent='Sign in to see your courses.';} });
})();
