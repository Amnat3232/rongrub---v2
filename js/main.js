document.addEventListener('DOMContentLoaded', function() {
    const ctaBtn = document.querySelector('.cta');
    
    ctaBtn.addEventListener('click', function() {
        // สร้าง Pawn Form
        const container = document.querySelector('.container');
        container.innerHTML += `
            <section class="pawn-form" style="background: rgba(255,255,255,0.95); margin: 2rem 0; padding: 2rem; border-radius: 20px; backdrop-filter: blur(10px);">
                <h3 style="color: #333; margin-bottom: 1.5rem;">🧮 คำนวณจำนำทันที</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">มูลค่าสินทรัพย์ (บาท)</label>
                        <input type="number" id="assetValue" value="10000" min="1000" style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 10px; font-size: 16px;">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">ระยะเวลา (เดือน)</label>
                        <input type="number" id="months" value="3" min="1" max="12" style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 10px; font-size: 16px;">
                    </div>
                </div>
                <div style="text-align: center; margin: 1.5rem 0;">
                    <button onclick="calculatePawn()" style="background: linear-gradient(45deg, #27ae60, #2ecc71); color: white; padding: 15px 30px; border: none; border-radius: 50px; font-size: 1.1rem; cursor: pointer; box-shadow: 0 8px 25px rgba(39,174,96,0.4); transition: all 0.3s;">
                        💰 คำนวณดอกเบี้ย
                    </button>
                    <div id="result" style="margin-top: 1.5rem; font-size: 1.4rem; font-weight: bold; color: #2c3e50; min-height: 60px;"></div>
                </div>
            </section>
        `;
    });
});

function calculatePawn() {
    const value = parseFloat(document.getElementById('assetValue').value);
    const months = parseInt(document.getElementById('months').value);
    
    const rate = 0.015; // 1.5% ต่อเดือน
    const interest = value * rate * months;
    const totalPayback = value + interest;
    
    document.getElementById('result').innerHTML = `
        <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 1.5rem; border-radius: 15px; margin: 1rem 0;">
            <div style="font-size: 1.6rem; margin-bottom: 0.5rem;">
                รับเงินทันที: <span style="color: #27ae60; font-size: 2rem;">${value.toLocaleString()} ฿</span>
            </div>
            <div style="font-size: 1.3rem;">
                📈 ดอกเบี้ย ${months} เดือน: <span style="color: #e74c3c;">${interest.toLocaleString()} ฿</span>
            </div>
            <div style="font-size: 1.3rem; margin-top: 0.5rem;">
                💵 รวมไถ่ถอน: <span style="color: #f39c12;">${totalPayback.toLocaleString()} ฿</span>
            </div>
        </div>
    `;
}

