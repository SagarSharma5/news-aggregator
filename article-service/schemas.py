from marshmallow import Schema, fields, validate

class ArticleSchema(Schema):
    id = fields.Int(dump_only=True)
    title = fields.Str(required=True, validate=validate.Length(min=5))
    content = fields.Str(required=True, validate=validate.Length(min=10))
    author = fields.Str(required=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)
