from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser
from .ml_model import predict_image

class PredictView(APIView):
    parser_classes = [MultiPartParser]  # allows file uploads (like images)

    def post(self, request, *args, **kwargs):
        image_file = request.FILES.get('image')
        if not image_file:
            return Response({"error": "No image uploaded."}, status=400)

        label, confidence = predict_image(image_file)

        return Response({
            "class": label,
            "confidence": confidence
        })