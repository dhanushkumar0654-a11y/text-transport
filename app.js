let currentRide = 'swoosh-x';
let isBooked = false;

function navigate(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(el => {
        el.classList.remove('active');
        // Reset display to none after transition (handled via css classes usually, simplified here)
        setTimeout(() => {
            if(!el.classList.contains('active')) el.style.display = 'none';
        }, 300);
    });

    // Show target view
    const target = document.getElementById(viewId);
    target.style.display = viewId === 'home' ? 'grid' : 'block';
    // Small delay to allow display block to apply before opacity transition
    setTimeout(() => {
        target.classList.add('active');
    }, 10);
}

function selectVehicle(element, type) {
    // UI Update
    document.querySelectorAll('.vehicle-card').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    
    // State Update
    currentRide = type;
}

function confirmBooking() {
    const pickup = document.getElementById('pickup').value;
    const dropoff = document.getElementById('dropoff').value;

    if (!pickup || !dropoff) {
        alert('Please enter pickup and dropoff locations.');
        return;
    }

    // Simulate API Call
    const btn = document.querySelector('#book .btn-primary');
    const originalText = btn.innerText;
    btn.innerText = 'Searching Drivers...';
    btn.disabled = true;

    setTimeout(() => {
        isBooked = true;
        btn.innerText = originalText;
        btn.disabled = false;
        
        // Update Status View
        updateStatusView(pickup, dropoff);
        
        // Navigate
        navigate('status');
    }, 2000);
}

function updateStatusView(pickup, dropoff) {
    const container = document.getElementById('status-content');
    container.innerHTML = `
        <div class="loader"></div>
        <h2 style="margin-bottom:0.5rem">Driver En Route</h2>
        <p style="color:var(--text-muted); margin-bottom: 2rem">Arriving in 4 minutes</p>
        
        <div style="text-align:left; width:100%; background:rgba(0,0,0,0.2); padding:1rem; border-radius:12px;">
            <div style="margin-bottom:0.5rem"><strong>From:</strong> ${pickup}</div>
            <div><strong>To:</strong> ${dropoff}</div>
            <div style="margin-top:1rem; padding-top:1rem; border-top:1px solid var(--glass-border); display:flex; justify-content:space-between">
                <span>Vehicle:</span>
                <span style="text-transform:capitalize">${currentRide.replace('-', ' ')}</span>
            </div>
        </div>

        <button class="btn btn-secondary full-width" onclick="cancelRide()">Cancel Ride</button>
    `;
}

function cancelRide() {
    if(confirm('Are you sure you want to cancel?')) {
        isBooked = false;
        document.getElementById('status-content').innerHTML = `
            <div class="empty-state">
                <p>Ride cancelled.</p>
                <button class="btn btn-secondary" onclick="navigate('book')">Book New Ride</button>
            </div>
        `;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Default view
});
