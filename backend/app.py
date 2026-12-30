"""
RTI Assistant — Python Flask Backend
AI-Based RTI Application Drafting Assistant

This backend provides REST API endpoints for:
- User authentication (mock)
- RTI draft generation using mock NLP processing
- Draft CRUD operations
- Quality analysis

The AI/NLP functionality is designed to be replaced with
actual models (spaCy, Hugging Face, etc.) when ready.
"""

import os
import json
import re
import uuid
from datetime import datetime
# pyrefly: ignore [missing-import]
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ============================================
# In-memory storage (replace with database later)
# ============================================
users = {}
drafts = {}
sessions = {}


# ============================================
# HELPER: Mock NLP Processing
# ============================================
def analyze_requirement(requirement_text):
    """
    Mock NLP analysis of the user's information requirement.
    In production, this would use spaCy, NLTK, or a transformer model
    to extract entities, intent, and structure the information.
    """
    text = requirement_text.lower()
    
    # Entity extraction (mock)
    entities = {
        'dates': [],
        'locations': [],
        'departments': [],
        'amounts': [],
        'quantities': [],
        'documents': []
    }
    
    # Detect date-related phrases
    date_patterns = [
        r'\b\d{4}\b',
        r'\blast\s+\d+\s+years?\b',
        r'\bcurrent\s+year\b',
        r'\bfinancial\s+year\b',
        r'\bsince\s+\d{4}\b'
    ]
    for pattern in date_patterns:
        matches = re.findall(pattern, text)
        entities['dates'].extend(matches)
    
    # Detect quantity patterns
    if any(word in text for word in ['how many', 'number of', 'count', 'total']):
        entities['quantities'].append('quantity_requested')
    
    # Detect financial patterns
    if any(word in text for word in ['spent', 'cost', 'budget', 'expenditure', 'amount', 'funds', 'allocation']):
        entities['amounts'].append('financial_info_requested')
    
    # Detect document requests
    if any(word in text for word in ['copy', 'document', 'record', 'report', 'order', 'notification']):
        entities['documents'].append('document_requested')
    
    # Intent classification (mock)
    intent = 'information_request'
    if any(word in text for word in ['status', 'progress', 'update']):
        intent = 'status_inquiry'
    elif any(word in text for word in ['complaint', 'grievance', 'problem']):
        intent = 'grievance_related'
    
    # Confidence score (mock)
    confidence = min(0.95, 0.6 + len(requirement_text) / 500)
    
    return {
        'entities': entities,
        'intent': intent,
        'confidence': round(confidence, 2),
        'word_count': len(requirement_text.split()),
        'key_terms': extract_key_terms(text)
    }


def extract_key_terms(text):
    """Extract potential key terms from the requirement."""
    # Remove common stop words
    stop_words = {
        'i', 'want', 'to', 'know', 'the', 'a', 'an', 'is', 'are', 'was', 'were',
        'how', 'what', 'when', 'where', 'which', 'who', 'my', 'in', 'of', 'and',
        'for', 'on', 'at', 'by', 'about', 'that', 'this', 'it', 'from', 'with',
        'has', 'have', 'had', 'been', 'being', 'be', 'do', 'does', 'did', 'can',
        'could', 'would', 'should', 'much', 'many', 'during', 'last', 'please',
        'me', 'need', 'like', 'also', 'or', 'if', 'any', 'some', 'their', 'them'
    }
    words = re.findall(r'\b[a-z]+\b', text)
    key_terms = [w for w in words if w not in stop_words and len(w) > 2]
    # Return unique terms
    seen = set()
    unique_terms = []
    for term in key_terms:
        if term not in seen:
            seen.add(term)
            unique_terms.append(term)
    return unique_terms[:10]


def generate_rti_questions(requirement_text, analysis):
    """
    Generate structured RTI questions from the analyzed requirement.
    In production, this would use a language model for generation.
    """
    text = requirement_text.lower()
    questions = []
    
    # Generate questions based on detected patterns
    if 'quantity_requested' in analysis['entities'].get('quantities', []):
        questions.append(
            f"Total number/count of the items or activities mentioned in the request "
            f"for the specified period."
        )
    
    if 'financial_info_requested' in analysis['entities'].get('amounts', []):
        questions.append(
            f"Total expenditure incurred on the said activity/project during the "
            f"relevant period, including a detailed breakup if available."
        )
    
    if 'document_requested' in analysis['entities'].get('documents', []):
        questions.append(
            f"Copies of all relevant documents, records, orders, or notifications "
            f"pertaining to the above matter."
        )
    
    if analysis['intent'] == 'status_inquiry':
        questions.append(
            f"Current status and progress of the project/activity as of the date "
            f"of this application, including reasons for any delay if applicable."
        )
    
    # Add specific questions based on keywords
    if any(w in text for w in ['contractor', 'company', 'agency', 'vendor']):
        questions.append(
            f"Details of the contractor(s) or agency(ies) involved, including "
            f"contract value, scope of work, and selection process."
        )
    
    if any(w in text for w in ['timeline', 'deadline', 'completion', 'schedule']):
        questions.append(
            f"Expected date of completion and timeline for the project/activity, "
            f"along with any revised schedules."
        )
    
    if any(w in text for w in ['approval', 'permission', 'sanction', 'order']):
        questions.append(
            f"Copy of the approval/sanction order along with the date and "
            f"authority that granted the approval."
        )
    
    # Ensure minimum 3 questions
    if len(questions) < 2:
        clean_req = requirement_text.strip()
        if len(clean_req) > 100:
            clean_req = clean_req[:100] + '...'
        questions.append(
            f'Details and records pertaining to: "{clean_req}"'
        )
    
    if len(questions) < 3:
        questions.append(
            f"Any relevant correspondence, orders, files, or official communications "
            f"related to the above matter for the specified period."
        )
    
    if len(questions) < 3:
        questions.append(
            f"Copies of relevant documents, approvals, or notifications pertaining "
            f"to the above request."
        )
    
    return questions


def assess_draft_quality(questions, form_data):
    """Assess the quality of the generated draft."""
    # Clarity assessment
    avg_question_length = sum(len(q.split()) for q in questions) / max(len(questions), 1)
    clarity = 'high' if avg_question_length > 10 else 'good' if avg_question_length > 5 else 'moderate'
    
    # Completeness assessment
    has_authority = bool(form_data.get('public_authority'))
    has_department = bool(form_data.get('department'))
    has_period = bool(form_data.get('time_period_from')) or bool(form_data.get('time_period_to'))
    completeness_score = sum([has_authority, has_department, has_period, len(questions) >= 3])
    completeness = 'high' if completeness_score >= 3 else 'good' if completeness_score >= 2 else 'moderate'
    
    # Relevance — based on question count and specificity
    relevance = 'high' if len(questions) >= 3 else 'good'
    
    return {
        'clarity': clarity,
        'completeness': completeness,
        'relevance': relevance,
        'review_required': True,
        'score': round(min(1.0, (completeness_score + len(questions)) / 7), 2)
    }


# ============================================
# API ROUTES
# ============================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        'status': 'healthy',
        'service': 'RTI Assistant API',
        'version': '1.0.0',
        'timestamp': datetime.now().isoformat()
    })


# --- AUTH ENDPOINTS ---

@app.route('/api/auth/login', methods=['POST'])
def login():
    """Login endpoint — authenticates user with username@123 password format."""
    data = request.json or {}
    email = data.get('email', '').strip()
    password = data.get('password', '').strip()
    
    if not email or not password:
        return jsonify({'error': 'Please enter both email address and password.'}), 400
    
    username = email.split('@')[0].strip().lower()
    expected_password = f"{username}@123"
    
    if password.lower() != expected_password:
        return jsonify({'error': f'Invalid password. Password must follow the format: {username}@123'}), 400
    
    # Check if user was registered previously
    existing_user = next((u for u in users.values() if u.get('email', '').lower() == email.lower()), None)
    if existing_user:
        user = existing_user
    else:
        # Derive name from email if not provided (e.g., "gopika.b@gmail.com" -> "Gopika B")
        name_part = email.split('@')[0].replace('.', ' ').replace('_', ' ').replace('-', ' ')
        formatted_name = ' '.join(word.capitalize() for word in name_part.split()) if name_part else 'User'
        user_id = str(uuid.uuid4())[:8]
        user = {
            'id': f'usr_{user_id}',
            'name': data.get('name') or formatted_name,
            'email': email,
            'address': '',
            'phone': '',
            'joined_date': datetime.now().strftime('%Y-%m-%d')
        }
        users[user['id']] = user
    
    session_token = str(uuid.uuid4())
    sessions[session_token] = user
    
    return jsonify({
        'user': user,
        'token': session_token
    })


@app.route('/api/auth/signup', methods=['POST'])
def signup():
    """Signup endpoint — creates user account with username@123 password format."""
    data = request.json or {}
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '').strip()
    
    if not name or not email or not password:
        return jsonify({'error': 'Please fill in all required fields.'}), 400
    
    username = email.split('@')[0].strip().lower()
    expected_password = f"{username}@123"
    
    if password.lower() != expected_password:
        return jsonify({'error': f'Password must follow the required format: {username}@123'}), 400
    
    # Check if user already exists with this email
    existing_user = next((u for u in users.values() if u.get('email', '').lower() == email.lower()), None)
    if existing_user:
        existing_user['name'] = name
        user = existing_user
    else:
        user_id = str(uuid.uuid4())[:8]
        user = {
            'id': f'usr_{user_id}',
            'name': name,
            'email': email,
            'address': '',
            'phone': '',
            'joined_date': datetime.now().strftime('%Y-%m-%d')
        }
        users[user['id']] = user
        
    session_token = str(uuid.uuid4())
    sessions[session_token] = user
    
    return jsonify({
        'user': user,
        'token': session_token
    }), 201


# --- DRAFT GENERATION ---

@app.route('/api/drafts/generate', methods=['POST'])
def generate_draft():
    """
    Main endpoint: Analyze requirement and generate RTI draft.
    
    Expected JSON body:
    {
        "requirement": "I want to know how many streetlights...",
        "public_authority": "Municipal Corporation",
        "department": "Public Works",
        "time_period_from": "2024-01-01",
        "time_period_to": "2025-12-31",
        "response_format": "electronic",
        "applicant_name": "User Name",
        "applicant_address": "User Address",
        "applicant_email": "user@email.com"
    }
    """
    data = request.json
    requirement = data.get('requirement', '')
    
    if not requirement or len(requirement.strip()) < 20:
        return jsonify({
            'error': 'Please describe what information you\'re looking for (at least 20 characters).'
        }), 400
    
    # Step 1: NLP Analysis
    analysis = analyze_requirement(requirement)
    
    # Step 2: Generate Questions
    questions = generate_rti_questions(requirement, analysis)
    
    # Step 3: Assess Quality
    quality = assess_draft_quality(questions, data)
    
    # Step 4: Build Draft
    words = requirement.split()
    title_base = ' '.join(words[:6])
    title_base = re.sub(r'^(I want to know |I need to know |I would like to know )', '', title_base, flags=re.IGNORECASE)
    title = title_base.strip().capitalize() if title_base.strip() else 'RTI Application Draft'
    
    draft_id = f'draft_{uuid.uuid4().hex[:8]}'
    draft = {
        'id': draft_id,
        'title': title,
        'requirement': requirement,
        'public_authority': data.get('public_authority', 'Concerned Public Authority'),
        'department': data.get('department', ''),
        'time_period': {
            'from': data.get('time_period_from', ''),
            'to': data.get('time_period_to', '')
        },
        'response_format': data.get('response_format', 'electronic'),
        'applicant_name': data.get('applicant_name', '[Your Name]'),
        'applicant_address': data.get('applicant_address', '[Your Address]'),
        'applicant_email': data.get('applicant_email', '[Your Email]'),
        'questions': questions,
        'quality': quality,
        'analysis': {
            'entities': analysis['entities'],
            'intent': analysis['intent'],
            'confidence': analysis['confidence'],
            'key_terms': analysis['key_terms']
        },
        'status': 'completed',
        'created_at': datetime.now().isoformat(),
        'updated_at': datetime.now().isoformat()
    }
    
    drafts[draft_id] = draft
    
    return jsonify({
        'draft': draft,
        'analysis_summary': {
            'entities_found': sum(len(v) for v in analysis['entities'].values()),
            'confidence': analysis['confidence'],
            'questions_generated': len(questions),
            'quality_score': quality['score']
        }
    }), 201


# --- DRAFT CRUD ---

@app.route('/api/drafts', methods=['GET'])
def get_drafts():
    """Get all drafts."""
    draft_list = sorted(
        drafts.values(),
        key=lambda d: d.get('created_at', ''),
        reverse=True
    )
    return jsonify({'drafts': draft_list})


@app.route('/api/drafts/<draft_id>', methods=['GET'])
def get_draft(draft_id):
    """Get a single draft by ID."""
    draft = drafts.get(draft_id)
    if not draft:
        return jsonify({'error': 'Draft not found'}), 404
    return jsonify({'draft': draft})


@app.route('/api/drafts/<draft_id>', methods=['PUT'])
def update_draft(draft_id):
    """Update a draft."""
    draft = drafts.get(draft_id)
    if not draft:
        return jsonify({'error': 'Draft not found'}), 404
    
    data = request.json
    updatable_fields = [
        'applicant_name', 'applicant_address', 'applicant_email',
        'public_authority', 'department', 'response_format',
        'questions', 'status'
    ]
    
    for field in updatable_fields:
        if field in data:
            draft[field] = data[field]
    
    if 'time_period_from' in data or 'time_period_to' in data:
        draft['time_period'] = {
            'from': data.get('time_period_from', draft['time_period']['from']),
            'to': data.get('time_period_to', draft['time_period']['to'])
        }
    
    draft['updated_at'] = datetime.now().isoformat()
    
    # Re-assess quality if questions changed
    if 'questions' in data:
        draft['quality'] = assess_draft_quality(draft['questions'], draft)
    
    return jsonify({'draft': draft})


@app.route('/api/drafts/<draft_id>', methods=['DELETE'])
def delete_draft(draft_id):
    """Delete a draft."""
    if draft_id not in drafts:
        return jsonify({'error': 'Draft not found'}), 404
    del drafts[draft_id]
    return jsonify({'message': 'Draft deleted successfully'})


# --- QUALITY ANALYSIS ---

@app.route('/api/drafts/<draft_id>/analyze', methods=['POST'])
def analyze_draft(draft_id):
    """Re-analyze the quality of a draft."""
    draft = drafts.get(draft_id)
    if not draft:
        return jsonify({'error': 'Draft not found'}), 404
    
    quality = assess_draft_quality(draft['questions'], draft)
    draft['quality'] = quality
    draft['updated_at'] = datetime.now().isoformat()
    
    return jsonify({
        'quality': quality,
        'analysis': draft.get('analysis', {})
    })


# ============================================
# RUN
# ============================================
if __name__ == '__main__':
    print("\n  RTI Assistant — Backend API")
    print("  ===========================")
    print("  Server running at http://localhost:5000")
    print("  API docs: http://localhost:5000/api/health\n")
    
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=True
    )
