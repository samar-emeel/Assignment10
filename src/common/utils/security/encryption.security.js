import crypto from 'node:crypto'
import { IV_LENGTH } from '../../../../config/config.service.js';
import { ENC_SECRET_KEY } from '../../../../config/config.service.js';



export const generateEncryption=async (plaintext)=>{

  const iv = crypto.randomBytes(IV_LENGTH);
  const cipherIV = crypto.createCipheriv('aes-256-cbc', ENC_SECRET_KEY, iv);
  let ciphertext=cipherIV.update(plaintext,'utf-8','hex');
  ciphertext +=cipherIV.final('hex')
  console.log({iv,iVT:iv.toString('hex'),cipherIV,ciphertext});
  return `${iv.toString('hex')}:${ciphertext}`
  
}

export const generateDecryption=async(ciphertext)=>{

const [iv,encryptedData]=ciphertext.split(":")||[]
const ivLIKEBinary=Buffer.from(iv,'hex')
  const decipherIv = crypto.createDecipheriv('aes-256-cbc', ENC_SECRET_KEY, ivLIKEBinary);
let plaintext=decipherIv.update(encryptedData,'hex','utf8')
plaintext+=decipherIv.final('utf-8')
console.log({iv,encryptedData,ivLIKEBinary,decipherIv,plaintext});
return plaintext;

}































































































// import crypto from 'crypto';
// import { ENC_BYTE } from '../../../../config/config.service.js';


// const IV_LENGTH = 16;
// const ENCRYPTION_SECRET_KEY = Buffer.from(ENC_BYTE);//must be 32

// export const encrypt =async (text) => {
//   const iv = crypto.randomBytes(IV_LENGTH);
//   console.log({ENCRYPTION_SECRET_KEY,iv});
  

//   const cipher = crypto.createCipheriv('aes-256-cbc', ENCRYPTION_SECRET_KEY, iv);
//   console.log(cipher);
  

//   let encryptedData = cipher.update(text, 'utf-8', 'hex');
//   console.log(encryptedData);
  
//   encryptedData += cipher.final('hex');
//   console.log(encryptedData);
  

//   return `${iv.toString('hex')}:${encryptedData}`;
// }

// export const decrypt = async(encryptedData) => {
//   const [iv, encryptedText] = encryptedData.split(":"); // []

//   const binaryLikeIv = Buffer.from(iv, 'hex');

//   const decipher = crypto.createDecipheriv('aes-256-cbc', ENCRYPTION_SECRET_KEY, binaryLikeIv);
//   console.log({decipher});
  

//   let decryptedData = decipher.update(encryptedText, 'hex', 'utf8');
  
//   decryptedData += decipher.final('utf-8');
//   console.log({decryptedData});


//   return decryptedData;
// }