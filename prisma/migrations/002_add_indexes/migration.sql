CREATE INDEX idx_projects_status ON Projects(status);
CREATE INDEX idx_tasks_status ON Tasks(status);
CREATE INDEX idx_issues_status ON Issues(status);
CREATE INDEX idx_notifications_user_id ON Notifications(user_id);
CREATE INDEX idx_notifications_read_status ON Notifications(read_status);