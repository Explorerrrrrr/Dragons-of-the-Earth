const { execSync } = require(child_process);
module.exports = async (params) = {
    execSync(git pull origin main --no-edit, { cwd params.app.vault.adapter.basePath });
    new Notice(Лор успешно обновлен из main!);
};