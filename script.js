// ============================================
// CONFIGURATION - REPLACE WITH YOUR URL
// ============================================
var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwK00_HaUzJH6du_mCv36GKvdLBIXd_zpsgE9N5Q7azoIw70jENCKm5tvm9awFMYjew/exec";

// Base URL for verification page (change this to your hosted verify.html location)
var VERIFY_PAGE_URL = window.location.href.replace('payment.html', 'verify.html');
// ============================================

// File Upload - CNIC
function updateCNICFileName(input) {
    var label = document.getElementById('cnicFileLabel');
    var previewContainer = document.getElementById('cnic-preview-container');
    var previewImage = document.getElementById('cnic-preview-image');

    if (input.files && input.files[0]) {
        var file = input.files[0];

        // Check file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            Swal.fire('Error', 'File size must be less than 10 MB', 'error');
            input.value = '';
            return;
        }

        label.textContent = "Selected: " + file.name;
        label.style.color = "var(--primary)";
        label.style.fontWeight = "600";

        // Show Preview for images
        if (file.type.startsWith('image/')) {
            var reader = new FileReader();
            reader.onload = function (e) {
                previewImage.src = e.target.result;
                previewContainer.style.display = 'block';
            }
            reader.readAsDataURL(file);
        } else {
            previewContainer.style.display = 'none';
        }
    } else {
        label.textContent = "Upload CNIC (PDF or Image, Max 10 MB)";
        label.style.color = "#777";
        label.style.fontWeight = "normal";
        previewContainer.style.display = 'none';
        previewImage.src = "";
    }
}

// File Upload - Payment Receipt
function updateFileName(input) {
    var label = document.getElementById('fileLabel');
    var previewContainer = document.getElementById('preview-container');
    var previewImage = document.getElementById('preview-image');

    if (input.files && input.files[0]) {
        var file = input.files[0];

        // Check file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            Swal.fire('Error', 'File size must be less than 10 MB', 'error');
            input.value = '';
            return;
        }

        label.textContent = "Selected: " + file.name;
        label.style.color = "var(--primary)";
        label.style.fontWeight = "600";

        // Show Preview for images
        if (file.type.startsWith('image/')) {
            var reader = new FileReader();
            reader.onload = function (e) {
                previewImage.src = e.target.result;
                previewContainer.style.display = 'block';
            }
            reader.readAsDataURL(file);
        } else {
            previewContainer.style.display = 'none';
        }
    } else {
        label.textContent = "Upload Payment Receipt (PDF or Image, Max 10 MB)";
        label.style.color = "#777";
        label.style.fontWeight = "normal";
        previewContainer.style.display = 'none';
        previewImage.src = "";
    }
}

// Convert file to Base64
function toBase64(file) {
    return new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = function () {
            // Remove the "data:*/*;base64," prefix
            var result = reader.result.split(',')[1];
            resolve(result);
        };
        reader.onerror = function (error) {
            reject(error);
        };
    });
}

// Form Submission Handler
document.getElementById('regForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    var submitBtn = document.querySelector('.btn-submit');
    var originalBtnText = submitBtn.innerHTML;

    // 1. Collect Data
    var name = document.getElementById('fullName').value.trim();
    var email = document.getElementById('email').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var batch = document.getElementById('batch').value.trim();
    var typeInput = document.querySelector('input[name="regType"]:checked');
    var type = typeInput ? typeInput.value : null;
    var senderDetails = document.getElementById('senderDetails').value.trim();
    var cnicFileInput = document.getElementById('cnicFile');
    var cnicFile = cnicFileInput.files[0];
    var fileInput = document.getElementById('paymentProof');
    var file = fileInput.files[0];

    // Validation
    if (!file) {
        Swal.fire('Error', 'Please upload a payment receipt.', 'error');
        return;
    }

    if (!cnicFile) {
        Swal.fire('Error', 'Please upload your CNIC/Form-B/School Badge.', 'error');
        return;
    }

    if (!type) {
        Swal.fire('Error', 'Please select a category.', 'error');
        return;
    }

    // 2. Show Loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Processing...';

    Swal.fire({
        title: 'Registering...',
        html: '<p>Uploading your documents and generating ticket.</p><p style="font-size: 0.85rem; color: #888; margin-top: 10px;">This may take a moment...</p>',
        allowOutsideClick: false,
        didOpen: function () {
            Swal.showLoading();
        }
    });

    try {
        // 3. Convert Files to Base64
        var base64 = await toBase64(file);
        var cnicBase64 = await toBase64(cnicFile);

        // 4. Prepare Payload
        var payload = {
            name: name,
            email: email,
            phone: phone,
            batch: batch,
            type: type,
            senderDetails: senderDetails,
            file: base64,
            fileName: file.name,
            mimeType: file.type,
            cnicFile: cnicBase64,
            cnicFileName: cnicFile.name,
            cnicMimeType: cnicFile.type
        };

        // 5. Send to Google Apps Script
        var response = await fetch(SCRIPT_URL, {
            method: 'POST',
            body: JSON.stringify(payload)
        });

        var responseData = await response.json();

        if (responseData.result === 'success') {
            // 6. Success Handling
            Swal.fire({
                icon: 'success',
                title: 'Registration Confirmed!',
                text: 'Your ticket is ready. Please save or print it.',
                timer: 2500,
                showConfirmButton: false
            });

            // Generate the ticket
            generateTicket(name, type, responseData.id);

        } else {
            throw new Error(responseData.message || 'Unknown error occurred');
        }

    } catch (error) {
        console.error('Registration Error:', error);
        Swal.fire({
            icon: 'error',
            title: 'Registration Failed',
            html: '<p>' + error.message + '</p><p style="font-size: 0.85rem; color: #888; margin-top: 10px;">Please try again or contact support.</p>',
            confirmButtonColor: '#a8304e'
        });
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
    }
});

// Generate Ticket with QR Code
function generateTicket(name, type, id) {
    // Hide Form, Show Ticket
    document.getElementById('registration-view').style.display = 'none';
    document.getElementById('ticket-container').style.display = 'block';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Fill Data
    document.getElementById('ticketName').textContent = name;
    document.getElementById('ticketType').textContent = type;
    document.getElementById('ticketID').textContent = id;

    // Generate QR Code
    var qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = ""; // Clear previous

    // Create verification URL that links to verify.html page
    var verificationUrl = VERIFY_PAGE_URL + '?id=' + encodeURIComponent(id);

    new QRCode(qrContainer, {
        text: verificationUrl,
        width: 150,
        height: 150,
        colorDark: "#a8304e",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    console.log('Ticket Generated Successfully!');
    console.log('Verification URL:', verificationUrl);
}

// Reset form for new registration
function resetForm() {
    document.getElementById('regForm').reset();
    document.getElementById('registration-view').style.display = 'block';
    document.getElementById('ticket-container').style.display = 'none';

    // Reset file labels
    document.getElementById('fileLabel').textContent = "Upload Payment Receipt (PDF or Image, Max 10 MB)";
    document.getElementById('fileLabel').style.color = "#777";
    document.getElementById('fileLabel').style.fontWeight = "normal";
    document.getElementById('cnicFileLabel').textContent = "Upload CNIC (PDF or Image, Max 10 MB)";
    document.getElementById('cnicFileLabel').style.color = "#777";
    document.getElementById('cnicFileLabel').style.fontWeight = "normal";

    // Hide previews
    document.getElementById('preview-container').style.display = 'none';
    document.getElementById('cnic-preview-container').style.display = 'none';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Daily Countdown Timer (Pakistan Time)
function updateCountdown() {
    // Current Time in Pakistan (PKT)
    var now = new Date();
    var pktString = now.toLocaleString("en-US", { timeZone: "Asia/Karachi" });
    var pktNow = new Date(pktString);

    // Display Date
    var dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    var dateText = pktNow.toLocaleDateString('en-GB', dateOptions); // e.g., 18 December 2025

    // Update Deadline Text (Always shows "Today's" date as requested)
    var deadlineElement = document.getElementById('dynamic-deadline');
    // Safety check handled by subsequent if

    if (deadlineElement) deadlineElement.textContent = dateText;

    // Target: Next Midnight (24:00:00 of current day)
    var target = new Date(pktNow);
    target.setHours(24, 0, 0, 0);

    // Final Event Check: Dec 27, 2025 12:00 PM
    var finalEvent = new Date("December 27, 2025 12:00:00");
    if (pktNow > finalEvent) {
        document.getElementById('countdown-timer').textContent = "Registration Closed";
        document.getElementById('countdown-timer').style.color = "#ff6b6b";
        return;
    }

    // Calculate Difference
    var diff = target - pktNow;

    // Formatting
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((diff % (1000 * 60)) / 1000);

    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;

    document.getElementById('countdown-timer').textContent = hours + "h " + minutes + "m " + seconds + "s";
}

// Urgency Popup logic
function showUrgencyPopup() {
    // Check if we should show the popup
    if (!sessionStorage.getItem('popupShown')) {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 5000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
            }
        });

        Toast.fire({
            icon: 'warning',
            title: 'Hurry Up!',
            text: 'Registration deadline ends tonight.'
        });
        sessionStorage.setItem('popupShown', 'true');
    }
}

// Start Timer
setInterval(updateCountdown, 1000);
updateCountdown();
setTimeout(showUrgencyPopup, 1500);
