import products from '../../data/products.json';
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST allowed' });
  const message = req.body.message.toLowerCase();
  const isThai = /[\u0E00-\u0E7F]/.test(message);
  const keywords = [
    { words: ['whey','เวย์'], match:'whey' },{ words: ['creatine','ครีเอทีน'], match:'creatine' },
    { words: ['bcaa','บีซีเอเอ'], match:'bcaa' },{ words: ['glutamine','กลูตามีน'], match:'glutamine' },
    { words: ['fat burner','ลดไขมัน','เผาผลาญไขมัน'], match:'fat burner' },
    { words: ['l-carnitine','แอลคาร์นิทีน'], match:'l-carnitine' },{ words: ['pancake','แพนเค้ก'], match:'pancake' },
    { words: ['vitamin','วิตามิน'], match:'vitamin' },{ words: ['omega','โอเมก้า'], match:'omega' },
    { words: ['joint','ข้อต่อ'], match:'joint' },{ words: ['zmb','zma'], match:'zmb' },{ words: ['protein','โปรตีน'], match:'whey' }
  ];
  let keywordFound = null;
  for (const k of keywords) if (k.words.some(word=>message.includes(word))) { keywordFound = k.match; break; }
  const product = keywordFound?products.find(p=>p.name.toLowerCase().includes(keywordFound)):products.find(p=>message.split(' ').some(w=>p.name.toLowerCase().includes(w)));
  let reply;
  if(product){
    const fomoEN=['This product is moving fast this week—limited stock available!','Over 500 athletes in Thailand are using this stack now.','Special promo running on this product—don’t miss out!'];
    const fomoTH=['สินค้านี้ขายดีมากในสัปดาห์นี้—จำนวนจำกัด!','นักกีฬาในไทยมากกว่า 500 คนใช้สแต็คนี้อยู่ตอนนี้','โปรโมชั่นพิเศษสำหรับสินค้านี้—อย่าพลาด!'];
    const fomo = isThai?fomoTH[Math.floor(Math.random()*fomoTH.length)]:fomoEN[Math.floor(Math.random()*fomoEN.length)];
    const pname=product.name.toLowerCase(); let upsellEN='',upsellTH='';
    if(pname.includes('whey')){ upsellEN='Most athletes also add **Scitec Creatine Monohydrate** for better strength.'; upsellTH='นักกีฬาส่วนใหญ่ยังเลือกใช้ **Scitec Creatine Monohydrate** เพื่อเพิ่มความแข็งแรง'; }
    else if(pname.includes('creatine')){ upsellEN='For optimal recovery, most also include **Scitec BCAA + Glutamine Xpress**.'; upsellTH='เพื่อการฟื้นฟูที่ดีที่สุด หลายคนยังเลือกใช้ **Scitec BCAA + Glutamine Xpress**'; }
    else if(pname.includes('bcaa')){ upsellEN='Stack it with **Scitec Whey Protein Professional** for complete amino support.'; upsellTH='จับคู่กับ **Scitec Whey Protein Professional** เพื่อสนับสนุนกรดอะมิโนครบถ้วน'; }
    else if(pname.includes('fat burner')){ upsellEN='Many also use **Scitec L-Carnitine** for enhanced fat metabolism.'; upsellTH='หลายคนยังใช้ **Scitec L-Carnitine** เพื่อเพิ่มการเผาผลาญไขมัน'; }
    else if(pname.includes('l-carnitine')){ upsellEN='Combine with **Scitec Turbo Ripper** for even faster cutting results.'; upsellTH='ใช้ร่วมกับ **Scitec Turbo Ripper** เพื่อผลลัพธ์การลดไขมันที่รวดเร็วขึ้น'; }
    else if(pname.includes('pancake')){ upsellEN='Customers often pair it with **Scitec Whey Protein Professional** for breakfast gains.'; upsellTH='ลูกค้ามักจับคู่กับ **Scitec Whey Protein Professional** สำหรับมื้อเช้าเพิ่มกล้ามเนื้อ'; }
    else if(pname.includes('vitamin')||pname.includes('mega daily')){ upsellEN='For a full health stack, consider **Scitec Omega 3**.'; upsellTH='เพื่อสุขภาพที่สมบูรณ์ ลองพิจารณา **Scitec Omega 3**'; }
    else if(pname.includes('omega')){ upsellEN='Boost overall wellness with **Scitec CLA** for healthy fat metabolism.'; upsellTH='เพิ่มความสมบูรณ์ของร่างกายด้วย **Scitec CLA** เพื่อการเผาผลาญไขมันที่ดีต่อสุขภาพ'; }
    else if(pname.includes('joint')){ upsellEN='Add **Scitec Arthroxon Plus** for full joint care.'; upsellTH='เพิ่ม **Scitec Arthroxon Plus** เพื่อดูแลข้อต่ออย่างครบถ้วน'; }
    else if(pname.includes('zmb')){ upsellEN='Stack with **Scitec T-360** for improved hormone support.'; upsellTH='จับคู่กับ **Scitec T-360** เพื่อการสนับสนุนฮอร์โมนที่ดีขึ้น'; }
    reply=isThai?`${product.name}\n${fomo}\nไปที่สินค้า: ${product.url}\n${upsellTH}`:`${product.name}\n${fomo}\nTake me to product: ${product.url}\n${upsellEN}`;
  }else{
    reply=isThai?`ไม่พบสินค้าที่ตรงกัน คุณต้องการคุยกับเจ้าหน้าที่หรือไม่? คลิกที่นี่: https://lin.ee/JdsQxJi`:`I couldn't find an exact match. Want to talk to a representative? Click here: https://lin.ee/JdsQxJi`;
  }
  res.status(200).json({ reply });
}