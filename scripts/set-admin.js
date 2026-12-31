// Run locally after downloading a Firebase service-account JSON key securely.
// Never upload the service-account key to GitHub.
const admin=require('firebase-admin');
const key=require(process.argv[2]);
const uid=process.argv[3];
if(!uid) throw new Error('Usage: node scripts/set-admin.js ./service-account.json FIREBASE_AUTH_UID');
admin.initializeApp({credential:admin.credential.cert(key)});
admin.auth().setCustomUserClaims(uid,{admin:true}).then(()=>{console.log('Admin claim set for',uid);process.exit(0);}).catch(e=>{console.error(e);process.exit(1);});
