const modules = ['express', 'cors', 'sqlite3', 'sqlite', 'path', 'axios'];
modules.forEach(m => {
    try {
        require(m);
        console.log(`${m}: OK`);
    } catch (e) {
        console.log(`${m}: FAILED - ${e.message}`);
    }
});
