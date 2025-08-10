from models import db, Article

def create_article(data):
    new_article = Article(**data)
    db.session.add(new_article)
    db.session.commit()
    return new_article

def get_all_articles(page, per_page):
    return Article.query.paginate(page=page, per_page=per_page, error_out=False)

def get_article_by_id(article_id):
    return Article.query.get_or_404(article_id)

def update_article(article_id, data):
    article = get_article_by_id(article_id)
    for key, value in data.items():
        setattr(article, key, value)
    db.session.commit()
    return article

def delete_article(article_id):
    article = get_article_by_id(article_id)
    db.session.delete(article)
    db.session.commit()
