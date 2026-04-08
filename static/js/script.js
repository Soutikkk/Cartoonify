document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements Reference
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const uploadContent = document.getElementById('upload-content');
    const previewImage = document.getElementById('preview-image');
    
    const cartoonifyBtn = document.getElementById('cartoonify-btn');
    const btnText = document.querySelector('.btn-text');
    const spinner = document.getElementById('spinner');
    
    const resultArea = document.getElementById('result-area');
    const resultImage = document.getElementById('result-image');
    const downloadBtn = document.getElementById('download-btn');

    // State variable to hold the chosen file
    let currentFile = null;

    // --- File Selection Handlers ---

    // 1. Click upload area to trigger file input
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // 2. Drag & Drop Visual Tweaks
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('drag-over');
    });

    // 3. Drop Handler
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    // 4. Input Change Handler
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFile(e.target.files[0]);
        }
    });

    // Validates the file and sets up the preview
    function handleFile(file) {
        // Validate MIME type
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file (PNG, JPG, JPEG, WEBP).');
            return;
        }

        currentFile = file;
        
        // Show Image Preview reading local file
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
            uploadContent.style.display = 'none';
            cartoonifyBtn.disabled = false; // Enable action button
            
            // Hide result area if choosing a new image
            resultArea.style.display = 'none';
        }
        reader.readAsDataURL(file);
    }


    // --- Processing Action Handler ---

    cartoonifyBtn.addEventListener('click', async () => {
        if (!currentFile) return;

        // 1. Update UI for processing state
        cartoonifyBtn.disabled = true;
        btnText.textContent = 'Processing Image...';
        spinner.style.display = 'block';
        resultArea.style.display = 'none';

        // 2. Prepare payload
        const formData = new FormData();
        formData.append('image', currentFile);

        // 3. HTTP Request
        try {
            const response = await fetch('/cartoonify', {
                method: 'POST',
                body: formData
            });

            // Parse response
            const data = await response.json();

            // 4. Update UI based on Response
            if (response.ok && data.success) {
                // Set the encoded image string to src
                resultImage.src = data.result_image;
                
                // Set the download link
                downloadBtn.href = data.result_image;
                const originalName = currentFile.name.split('.')[0];
                downloadBtn.download = `${originalName}_cartoonified.jpg`;
                
                // Show Area
                resultArea.style.display = 'block';
                
                // Smooth scroll to result
                setTimeout(() => {
                    resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);

            } else {
                // Backend returned an error
                alert(data.error || 'Server error occurred during processing.');
            }
        } catch (error) {
            console.error('Network Error:', error);
            alert('A network error occurred. Please check your connection and ensure the server is running.');
        } finally {
            // 5. Restore processing button UI
            cartoonifyBtn.disabled = false;
            btnText.textContent = 'Cartoonify Image';
            spinner.style.display = 'none';
        }
    });
});
