from flask import Blueprint, request, jsonify
from models import db, Comment

bp = Blueprint('comments', __name__)

@bp.route('/comments', methods=['POST'])
def create_comment():
    data = request.get_json()
    comment = Comment(
        article_id=data['article_id'],
        user_id=data['user_id'],
        content=data['content']
    )
    db.session.add(comment)
    db.session.commit()
    return jsonify({'message': 'Comment created'}), 201

@bp.route('/comments', methods=['GET'])
def get_comments():
    comments = Comment.query.all()
    return jsonify([{
        'id': c.id,
        'article_id': c.article_id,
        'user_id': c.user_id,
        'content': c.content,
        'created_at': c.created_at
    } for c in comments])

@bp.route('/comments/<int:id>', methods=['PUT'])
def update_comment(id):
    comment = Comment.query.get_or_404(id)
    data = request.get_json()
    comment.content = data.get('content', comment.content)
    db.session.commit()
    return jsonify({'message': 'Comment updated'})

@bp.route('/comments/<int:id>', methods=['DELETE'])
def delete_comment(id):
    comment = Comment.query.get_or_404(id)
    db.session.delete(comment)
    db.session.commit()
    return jsonify({'message': 'Comment deleted'})
