import tensorflow as tf
import numpy as np
from PIL import Image
import os

# Load the model
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'moringa_disease_model.h5')
model = tf.keras.models.load_model(MODEL_PATH)

# Define your class labels
class_labels = ['Healthy', 'Unhealthy']

def predict_image(img_file):
    # Load and preprocess the uploaded image
    img = Image.open(img_file).convert('RGB').resize((128, 128))
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    # Make prediction
    prediction = model.predict(img_array)[0][0]  # Single value between 0 and 1

    # Confidence is the probability of the predicted class
    if prediction >= 0.5:
        predicted_class = 'Unhealthy'
        confidence = prediction * 100
    else:
        predicted_class = 'Healthy'
        confidence = (1 - prediction) * 100

    # If confidence is too low
    if confidence < 70:
        return "Invalid", round(confidence, 2)

    return predicted_class, round(confidence, 2)

