// ส่วนนี้คือการดึง Element ต่างๆ จาก HTML เพื่อนำมาใช้งานใน JavaScript
const occasionSelect = document.getElementById('occasion');
const colorSelect = document.getElementById('color');
const generateBtn = document.getElementById('generateBtn');
const outfitDisplay = document.getElementById('outfit-display');

// นี่คือชุดข้อมูล (Data) ที่เราใช้ในการคำนวณและสุ่มชุด
// ข้อมูลถูกเก็บในรูปแบบ Object เพื่อให้เป็นระเบียบและจัดการง่าย
// แต่ละชุดจะมีรายละเอียดคือ ชื่อชุด (name), โทนสี (color) และไอเท็มเสริม (accessories)
// ชุดข้อมูลเสื้อผ้าที่จัดเป็นคู่ไว้แล้ว พร้อมไอเท็มเสริม
const outfitData = {
    // ชุดสำหรับโอกาสไปเที่ยวเล่น (Casual)
    casual: [
        { 
            name: 'เสื้อยืด + กางเกงยีนส์', 
            color: 'neutral',
            accessories: ['รองเท้าผ้าใบสีขาว', 'หมวกแก๊ป', 'กระเป๋าสะพายข้าง']
        },
        { 
            name: 'เสื้อเชิ้ต + กางเกงขาสั้น', 
            color: 'cool',
            accessories: ['รองเท้าแตะแฟชั่น', 'แว่นกันแดด', 'สร้อยคอเล็กๆ']
        },
        {
            name: 'เสื้อแขนยาว + กางเกงวอร์ม',
            color: 'warm',
            accessories: ['รองเท้าผ้าใบสีเข้ม', 'กระเป๋าเป้', 'หมวกบีนนี่']
        },
        {
            name: 'เดรสสบายๆ',
            color: 'any',
            accessories: ['รองเท้าแตะรัดส้น', 'สร้อยคอ choker', 'กระเป๋าสาน']
        }
    ],
    // ชุดสำหรับโอกาสไปทำงาน/งานทางการ (Formal)
    formal: [
        { 
            name: 'ชุด Blazer + กางเกงขายาว', 
            color: 'neutral',
            accessories: ['รองเท้าส้นสูง', 'กระเป๋าถือ', 'ต่างหูมุก']
        },
        { 
            name: 'เสื้อเชิ้ต + กระโปรงทรงสอบ', 
            color: 'cool',
            accessories: ['รองเท้าคัทชู', 'เข็มขัดหนัง', 'สร้อยคอเงิน']
        },
        {
            name: 'เดรสเรียบหรู',
            color: 'warm',
            accessories: ['รองเท้าส้นสูง', 'กระเป๋าคลัทช์', 'ต่างหูระย้า']
        }
    ],
    // ชุดสำหรับโอกาสไปออกกำลังกาย (Sporty)
    sporty: [
        { 
            name: 'เสื้อยืดออกกำลังกาย + กางเกงขาสั้น', 
            color: 'cool',
            accessories: ['รองเท้าวิ่ง', 'นาฬิกาออกกำลังกาย', 'หมวกแก๊ป']
        },
        { 
            name: 'สปอร์ตบรา + เลกกิ้ง', 
            color: 'warm',
            accessories: ['รองเท้าเทรนนิ่ง', 'ผ้าคาดผม', 'เสื้อคลุมกันลม']
        },
        {
            name: 'เสื้อวอร์ม + กางเกงวอร์ม',
            color: 'neutral',
            accessories: ['รองเท้าสนีกเกอร์', 'เป้สะพายหลัง']
        }
    ]
};

// นี่คือฟังก์ชันหลักที่ทำหน้าที่ "คำนวณ" และ "สุ่ม" ชุด
function generateOutfit() {
    // ดึงค่าที่ผู้ใช้เลือกจาก dropdown
    const selectedOccasion = occasionSelect.value;
    const selectedColor = colorSelect.value;
    
    // กรองชุดที่ตรงกับโอกาสที่เลือกโดยใช้ key ของ Objec
    const occasionOutfits = outfitData[selectedOccasion];

    // กรองชุดอีกครั้งเพื่อหาชุดที่ตรงกับโทนสีที่เลือก
    // คำสั่ง .filter() จะสร้าง Array ใหม่ที่มีเฉพาะชุดที่ตรงตามเงื่อนไข
    const filteredOutfits = occasionOutfits.filter(outfit => {
        if (selectedColor === 'any') {
            // ถ้าผู้ใช้เลือก "โทนสีใดก็ได้" ให้แสดงทั้งหมด
            return true;
        }
        // ถ้าไม่ ให้แสดงเฉพาะชุดที่มีสีตรงกับที่ผู้ใช้เลือก
        return outfit.color === selectedColor;
    });

    // ตรวจสอบว่ามีชุดที่ตรงตามเงื่อนไขหรือไม่
    if (filteredOutfits.length === 0) {
        // ถ้าไม่มี ให้แสดงข้อความแจ้งเตือน
        outfitDisplay.innerHTML = `
            <h2>ไม่มีชุดที่ตรงตามเงื่อนไข</h2>
            <p>ลองเลือกโทนสีอื่นดูนะคะ</p>
        `;
        return;
    }

    // สุ่มเลือกชุดหนึ่งชุดจากรายการที่ถูกกรองแล้ว
    const randomIndex = Math.floor(Math.random() * filteredOutfits.length);
    const randomOutfit = filteredOutfits[randomIndex];

    // นำข้อมูลไอเท็มเสริมมาสร้างเป็นรายการ HTML (<ul>)
    // .map() จะแปลง Array ของไอเท็มเสริมให้กลายเป็น Array ของ `<li>`
    // .join('') จะรวม Array ของ `<li>` ให้เป็นข้อความเดียว
    const accessoriesList = randomOutfit.accessories.map(item => `<li>${item}</li>`).join('');

    // แสดงผลลัพธ์ทั้งหมดลงในหน้าเว็บ
    // ใช้ Template literals (``) เพื่อให้ง่ายต่อการแทรกข้อมูลจาก JavaScript ลงใน HTML
    outfitDisplay.innerHTML = `
        <h2>คำแนะนำชุดวันนี้:</h2>
        <p>คุณควรใส่: **${randomOutfit.name}**</p>
        <h3>ไอเท็มเสริมที่แนะนำ:</h3>
        <ul>${accessoriesList}</ul>
    `;
}

// นี่คือส่วนที่ทำให้ปุ่มทำงาน
// เมื่อผู้ใช้คลิกปุ่ม "generateBtn" จะเรียกใช้ฟังก์ชัน "generateOutfit"
generateBtn.addEventListener('click', generateOutfit);