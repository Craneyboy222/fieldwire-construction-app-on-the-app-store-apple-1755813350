ALTER TABLE Users ADD CONSTRAINT chk_users_role CHECK (role IN ('admin', 'manager', 'user'));
ALTER TABLE Projects ADD CONSTRAINT chk_projects_status CHECK (status IN ('planned', 'in-progress', 'completed', 'on-hold'));
ALTER TABLE Tasks ADD CONSTRAINT chk_tasks_status CHECK (status IN ('pending', 'in-progress', 'completed'));
ALTER TABLE Tasks ADD CONSTRAINT chk_tasks_priority CHECK (priority IN ('low', 'medium', 'high'));
ALTER TABLE Issues ADD CONSTRAINT chk_issues_status CHECK (status IN ('open', 'closed', 'in-progress'));
ALTER TABLE Blueprints ADD CONSTRAINT chk_blueprints_version CHECK (version ~ '^\d+(\.\d+)*$');