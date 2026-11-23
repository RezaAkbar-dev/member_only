async function getHomePage(req, res){
    res.render('index');
}

function getMembersPage(req, res) {
    res.render("members", {
        user: req.user,
    });
}

module.exports = {
    getHomePage,
    getMembersPage,
}