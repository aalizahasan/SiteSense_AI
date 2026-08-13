from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'

    id = Column(String, primary_key=True)
    email = Column(String, unique=True, nullable=False)
    password_hash = Column(String, nullable=False)
    company = Column(String, nullable=True)
    plan = Column(String, default='Pro')
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    websites = relationship('Website', back_populates='user')


class Website(Base):
    __tablename__ = 'websites'

    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey('users.id'))
    domain = Column(String, nullable=False)
    url = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    last_scanned_at = Column(DateTime, nullable=True)

    user = relationship('User', back_populates='websites')
    scans = relationship('Scan', back_populates='website')
    competitors = relationship('Competitor', back_populates='website')
    scan_histories = relationship('ScanHistory', back_populates='website')


class Scan(Base):
    __tablename__ = 'scans'

    id = Column(String, primary_key=True)
    website_id = Column(String, ForeignKey('websites.id'))
    overall_score = Column(Integer, nullable=False)
    seo_score = Column(Integer, nullable=False)
    performance_score = Column(Integer, nullable=False)
    accessibility_score = Column(Integer, nullable=False)
    content_score = Column(Integer, nullable=False)
    technical_score = Column(Integer, nullable=False)
    best_practices_score = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    website = relationship('Website', back_populates='scans')
    pages = relationship('Page', back_populates='scan')
    seo_issues = relationship('SEOIssue', back_populates='scan')
    performance_metrics = relationship('PerformanceMetric', back_populates='scan')
    accessibility_issues = relationship('AccessibilityIssue', back_populates='scan')
    content_reports = relationship('ContentReport', back_populates='scan')
    recommendations = relationship('Recommendation', back_populates='scan')


class Page(Base):
    __tablename__ = 'pages'

    id = Column(String, primary_key=True)
    scan_id = Column(String, ForeignKey('scans.id'))
    url = Column(String, nullable=False)
    status_code = Column(Integer, default=200)
    load_time_ms = Column(Integer, default=450)
    page_size_kb = Column(Integer, default=1200)

    scan = relationship('Scan', back_populates='pages')


class SEOIssue(Base):
    __tablename__ = 'seo_issues'

    id = Column(String, primary_key=True)
    scan_id = Column(String, ForeignKey('scans.id'))
    category = Column(String, nullable=False)
    severity = Column(String, nullable=False) # Critical, Warning, Passed
    issue_type = Column(String, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    recommendation = Column(Text, nullable=True)

    scan = relationship('Scan', back_populates='seo_issues')


class PerformanceMetric(Base):
    __tablename__ = 'performance_metrics'

    id = Column(String, primary_key=True)
    scan_id = Column(String, ForeignKey('scans.id'))
    ttfb_ms = Column(Integer, default=180)
    fcp_ms = Column(Integer, default=1100)
    lcp_ms = Column(Integer, default=2100)
    cls = Column(Float, default=0.08)
    tti_ms = Column(Integer, default=3200)
    total_request_count = Column(Integer, default=48)
    js_size_kb = Column(Integer, default=1800)
    css_size_kb = Column(Integer, default=320)
    image_size_kb = Column(Integer, default=1200)

    scan = relationship('Scan', back_populates='performance_metrics')


class AccessibilityIssue(Base):
    __tablename__ = 'accessibility_issues'

    id = Column(String, primary_key=True)
    scan_id = Column(String, ForeignKey('scans.id'))
    element = Column(Text, nullable=False)
    selector = Column(String, nullable=True)
    issue_type = Column(String, nullable=False)
    wcag_level = Column(String, default='AA')
    recommendation = Column(Text, nullable=False)

    scan = relationship('Scan', back_populates='accessibility_issues')


class ContentReport(Base):
    __tablename__ = 'content_reports'

    id = Column(String, primary_key=True)
    scan_id = Column(String, ForeignKey('scans.id'))
    readability_score = Column(Integer, default=78)
    word_count = Column(Integer, default=1450)
    keyword_density = Column(Text, nullable=True)
    cta_clarity_score = Column(Integer, default=72)
    ai_critique = Column(Text, nullable=False)

    scan = relationship('Scan', back_populates='content_reports')


class Recommendation(Base):
    __tablename__ = 'recommendations'

    id = Column(String, primary_key=True)
    scan_id = Column(String, ForeignKey('scans.id'))
    priority = Column(String, nullable=False) # Critical, High, Medium, Low
    problem = Column(Text, nullable=False)
    why_it_matters = Column(Text, nullable=False)
    how_to_fix = Column(Text, nullable=False)
    expected_impact = Column(String, nullable=False)

    scan = relationship('Scan', back_populates='recommendations')


class Competitor(Base):
    __tablename__ = 'competitors'

    id = Column(String, primary_key=True)
    website_id = Column(String, ForeignKey('websites.id'))
    competitor_url = Column(String, nullable=False)
    overall_score = Column(Integer, default=82)
    seo_score = Column(Integer, default=84)
    performance_score = Column(Integer, default=78)

    website = relationship('Website', back_populates='competitors')


class ScanHistory(Base):
    __tablename__ = 'scan_histories'

    id = Column(String, primary_key=True)
    website_id = Column(String, ForeignKey('websites.id'))
    scan_date = Column(DateTime, default=datetime.datetime.utcnow)
    score = Column(Integer, nullable=False)
    issues_count = Column(Integer, default=12)
    resolved_count = Column(Integer, default=4)

    website = relationship('Website', back_populates='scan_histories')
