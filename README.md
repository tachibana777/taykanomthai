# TAY KANOM THAI

เว็บของร้านต่ายขนมไทย ขนมไทยและของทานเล่นทำเอง ขายที่ตลาดในอิตาลี มี 3 ภาษา: อิตาลี ไทย อังกฤษ

ตอนนี้มีหน้าแรก เมนู และตะกร้า ยังส่งออเดอร์ไม่ได้ ส่วนราคา ปริมาณ สารก่อภูมิแพ้ และวันตลาดเป็นตัวอย่างที่รอร้านยืนยัน

## เปิดดูในเครื่อง

ต้องมี [Node.js](https://nodejs.org/) 22.18 ขึ้นไป

```powershell
npm install
npm run dev
```

แล้วเปิด http://localhost:3100

## อยากแก้อะไร แก้ที่ไหน

| อยากแก้ | ไฟล์ |
|---|---|
| เมนู ราคา ปริมาณ สารก่อภูมิแพ้ วันที่มีขาย ของหมด คำค้นหาเพิ่มเติม (`also`) | `data/menu.ts` |
| กล่องที่จัดให้แล้ว ราคากล่อง ขนมที่เลือกใส่กล่องเองได้ | `data/boxes.ts` |
| วันตลาด เวลา สถานที่ วันสุดท้ายที่รับจอง | `data/markets.ts` |
| ลิงก์ Facebook รหัสไปรษณีย์ที่ส่งถึง ป้ายฉบับร่าง | `data/shop.ts` |
| ข้อความบนหน้า | `messages/it.json` `messages/th.json` `messages/en.json` |
| รูปเมนู | `public/images/menu/` ชื่อไฟล์ตรงกับ `id` ใน `data/menu.ts` |
| สีและขนาดตัวอักษร | `app/globals.css` |

เปลี่ยนรูปโดยใช้ชื่อไฟล์เดิมได้เลย ตอนเปิดในเครื่องให้รอ 1 นาทีแล้วโหลดหน้าใหม่ 2 ครั้ง ส่วนบนเว็บจริง ลูกค้าที่เคยเข้ามาแล้วอาจเห็นรูปเดิมต่ออีก 1–2 วัน

## ตรวจก่อน push

```powershell
npm test
npm run typecheck
npm run build
```

## รูปที่ไม่ได้ถ่ายโดยร้าน

ใช้แทนชั่วคราวจนกว่าจะมีรูปของร้านเอง

- `tom.jpg` ขนมต้ม: [Khanom tom, Chiang Mai](https://commons.wikimedia.org/wiki/File:Khanom_tom_-_Chiang_Mai_-_2017-07-10_(001).jpg) โดย Iudexvivorum (CC0 1.0)
- `mo-kaeng.jpg` ขนมหม้อแกง: [Mo Geng](https://commons.wikimedia.org/wiki/File:Mo_Geng.JPG) โดย Mattes (public domain)

รูปข้าวกะเพราไข่ดาว (`krapow.jpg`) ไม่อยู่ใน repo เพราะยังไม่รู้ว่าเป็นรูปของร้านหรือไม่ หน้าเว็บจะแสดงกรอบเปล่าแทน

## ฟอนต์

Playpen Sans Thai (หัวข้อ) และ IBM Plex Sans Thai Looped (เนื้อหา) อยู่ใน `fonts/` ใช้ตามสัญญาอนุญาต [SIL Open Font License 1.1](fonts/OFL.txt)
