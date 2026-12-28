// EDIT THIS FILE with your real business details.
export const config={
  phone:'+919445965076',       // e.g. '+91XXXXXXXXXX'
  whatsapp:'+919445965076',    // country code + number, digits only
  email:'murari.lohith.reddy.2124@gmail.com',
  instagram:'diamond_hues_hl',   // full profile URL
  formEndpoint:'',// optional, e.g. a Formspree URL
  address:'Hyderabad, Telangana, India',
};
export const wa=(msg='Hello Diamond Hues, I would like to enquire about home interiors.')=>
  config.whatsapp?`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(msg)}`:'/contact';
