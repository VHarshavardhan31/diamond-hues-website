// EDIT THIS FILE with your real business details.
export const config={
  phone:'',       // e.g. '+91XXXXXXXXXX'
  whatsapp:'',    // country code + number, digits only
  email:'',
  instagram:'',   // full profile URL
  formEndpoint:'',// optional, e.g. a Formspree URL
  address:'Hyderabad, Telangana, India',
};
export const wa=(msg='Hello Diamond Hues, I would like to enquire about home interiors.')=>
  config.whatsapp?`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(msg)}`:'/contact';
