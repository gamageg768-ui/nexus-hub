from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    slug = db.Column(db.String(100), unique=True, nullable=False)
    icon = db.Column(db.String(50), default='grid')
    color = db.Column(db.String(20), default='#6366f1')
    description = db.Column(db.Text)
    order = db.Column(db.Integer, default=0)
    services = db.relationship('Service', backref='category', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'slug': self.slug,
            'icon': self.icon,
            'color': self.color,
            'description': self.description,
            'order': self.order,
            'service_count': len([s for s in self.services if s.active])
        }

class Service(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    slug = db.Column(db.String(150), unique=True, nullable=False)
    description = db.Column(db.Text)
    url = db.Column(db.String(500))
    icon = db.Column(db.String(50), default='box')
    category_id = db.Column(db.Integer, db.ForeignKey('category.id'), nullable=False)
    featured = db.Column(db.Boolean, default=False)
    active = db.Column(db.Boolean, default=True)
    tags = db.Column(db.String(500), default='')
    badge = db.Column(db.String(50), default='')  # e.g. "New", "Beta", "Pro"

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'slug': self.slug,
            'description': self.description,
            'url': self.url,
            'icon': self.icon,
            'category_id': self.category_id,
            'category_name': self.category.name if self.category else '',
            'category_color': self.category.color if self.category else '#6366f1',
            'featured': self.featured,
            'active': self.active,
            'tags': self.tags.split(',') if self.tags else [],
            'badge': self.badge
        }
