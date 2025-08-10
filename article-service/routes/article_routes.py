from flask import Blueprint, request, jsonify
from schemas import ArticleSchema
from services.article_service import create_article, get_all_articles, get_article_by_id, update_article, delete_article

article_bp = Blueprint("articles", __name__)
article_schema = ArticleSchema()
articles_schema = ArticleSchema(many=True)

@article_bp.route("/articles", methods=["POST"])
def create():
    errors = article_schema.validate(request.json)
    if errors:
        return jsonify(errors), 400
    article = create_article(request.json)
    return jsonify(article_schema.dump(article)), 201

@article_bp.route("/articles", methods=["GET"])
def get_all():
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 5, type=int)
    pagination = get_all_articles(page, per_page)
    return jsonify({
        "articles": articles_schema.dump(pagination.items),
        "total": pagination.total,
        "pages": pagination.pages,
        "current_page": pagination.page
    })

@article_bp.route("/articles/<int:article_id>", methods=["GET"])
def get_one(article_id):
    article = get_article_by_id(article_id)
    return jsonify(article_schema.dump(article))

@article_bp.route("/articles/<int:article_id>", methods=["PUT"])
def update(article_id):
    errors = article_schema.validate(request.json, partial=True)
    if errors:
        return jsonify(errors), 400
    article = update_article(article_id, request.json)
    return jsonify(article_schema.dump(article))

@article_bp.route("/articles/<int:article_id>", methods=["DELETE"])
def delete(article_id):
    delete_article(article_id)
    return jsonify({"message": "Article deleted"}), 200
