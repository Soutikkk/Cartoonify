from flask import Flask, render_template, request, jsonify
import cv2
import numpy as np
import base64

app = Flask(__name__)

# Allowed file extensions pattern
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp'}

def allowed_file(filename):
    """Check if the uploaded file type is explicitly allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/', methods=['GET'])
def index():
    """Render the main UI page."""
    return render_template('index.html')

@app.route('/cartoonify', methods=['POST'])
def cartoonify():
    """Endpoint to process the uploaded image and return a cartoonified version."""
    
    # 1. Validation
    if 'image' not in request.files:
        return jsonify({'error': 'No file part in request'})
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No file selected for uploading'})
        
    if file and allowed_file(file.filename):
        try:
            # 2. Read image from stream into a numpy array (in-memory, no disk I/O)
            filestr = file.read()
            npimg = np.frombuffer(filestr, np.uint8)
            img = cv2.imdecode(npimg, cv2.IMREAD_COLOR)
            
            if img is None:
                return jsonify({'error': 'Uploaded file is not a valid image format'})

            # 3. OpenCV Processing: Cartoonify Effect
            # Step A: Convert to Grayscale
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            
            # Step B: Apply Median Blur to reduce noise
            gray = cv2.medianBlur(gray, 5)
            
            # Step C: Detect Edges using Adaptive Thresholding
            edges = cv2.adaptiveThreshold(gray, 255, 
                                          cv2.ADAPTIVE_THRESH_MEAN_C, 
                                          cv2.THRESH_BINARY, 9, 9)
            
            # Step D: Apply Bilateral Filter to smooth colors while preserving edges
            color = cv2.bilateralFilter(img, 9, 300, 300)
            
            # Step E: Combine edges with the smoothed color image
            cartoon = cv2.bitwise_and(color, color, mask=edges)
            
            # 4. Encode the processed image to send back directly without saving to disk
            _, buffer = cv2.imencode('.jpg', cartoon)
            encoded_image = base64.b64encode(buffer).decode('utf-8')
            
            return jsonify({
                'success': True,
                'result_image': f"data:image/jpeg;base64,{encoded_image}"
            })
            
        except Exception as e:
            print(f"Error processing image: {e}")
            return jsonify({'error': 'An internal error occurred during image processing'})
            
    return jsonify({'error': 'Invalid file type. Please upload an image.'})

if __name__ == '__main__':
    # Run the Flask app
    app.run(debug=True)
