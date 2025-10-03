here// Simple Trading Demo
(function(){
    // Remove old demo if exists
    if(document.getElementById('my-demo')) document.getElementById('my-demo').remove();
    
    // Create demo panel
    var demo = document.createElement('div');
    demo.id = 'my-demo';
    demo.innerHTML = `
    <div style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#1e2a3a;color:white;padding:20px;border-radius:15px;font-family:Arial;z-index:10000;min-width:300px;border:2px solid gold;text-align:center;">
        <h3 style="color:gold;margin:0 0 15px 0;">MY TRADING DEMO</h3>
        <div style="background:#2c3e50;padding:15px;border-radius:10px;margin-bottom:15px;">
            <div style="font-size:12px;color:#bdc3c7;">Demo Balance</div>
            <div id="balance" style="font-size:28px;font-weight:bold;color:#2ecc71;">$10,000.00</div>
        </div>
        <div style="margin-bottom:15px;">
            <input type="number" id="amount" value="100" style="width:100%;padding:8px;border:1px solid #34495e;background:#2c3e50;color:white;border-radius:4px;">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:15px;">
            <button onclick="trade('UP')" style="background:#27ae60;color:white;border:none;padding:10px;border-radius:5px;cursor:pointer;">UP</button>
            <button onclick="trade('DOWN')" style="background:#e74c3c;color:white;border:none;padding:10px;border-radius:5px;cursor:pointer;">DOWN</button>
        </div>
        <div style="background:#34495e;padding:10px;border-radius:5px;font-size:12px;">
            <div>Last: <span id="result">No trades</span></div>
        </div>
        <button onclick="document.getElementById('my-demo').remove()" style="width:100%;margin-top:10px;background:#e74c3c;color:white;border:none;padding:8px;border-radius:5px;cursor:pointer;">Close</button>
    </div>`;
    
    document.body.appendChild(demo);
    
    // Trading function
    window.trade = function(direction) {
        var amount = parseFloat(document.getElementById('amount').value) || 100;
        var balance = document.getElementById('balance');
        var current = parseFloat(balance.textContent.replace('$','').replace(',',''));
        
        var win = Math.random() > 0.4;
        var change = win ? amount : -amount;
        var newBalance = Math.max(0, current + change);
        
        balance.textContent = '$' + newBalance.toFixed(2);
        balance.style.color = win ? '#2ecc71' : '#e74c3c';
        
        document.getElementById('result').innerHTML = 
            '<span style="color:' + (win ? '#2ecc71' : '#e74c3c') + '">' + 
            direction + ' - ' + (win ? 'WIN' : 'LOSS') + ' ($' + (change > 0 ? '+' : '') + change + ')</span>';
        
        setTimeout(function(){ balance.style.color = '#2ecc71'; }, 1000);
    };
})();
