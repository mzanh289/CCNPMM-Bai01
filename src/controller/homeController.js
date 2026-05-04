import db from '../models/index'; // import database
import CRUDService from '../services/CRUDService'; // import service

// hàm getHomePage
let getHomePage = async (req, res) => {
    try {
        let data = await db.User.findAll();

        console.log('.....');
        console.log(data);
        console.log('.....');

        return res.render('homepage.ejs', {
            data: JSON.stringify(data)
        });

    } catch (e) {
        console.log(e);
    }
};

// hàm getAboutPage
let getAboutPage = (req, res) => {
    return res.render('test/about.ejs');
};

// hàm CRUD
let getCRUD = (req, res) => {
    return res.render('crud.ejs');
};

// hàm findAll CRUD
let getFindAllCrud = async (req, res) => {
    try {
        let data = await CRUDService.getAllUser();

        console.log('-----');
        console.log(data);
        console.log('-----');

        return res.render('users/findAllUser.ejs', {
            datalist: data
        });

    } catch (e) {
        console.log(e);
    }
};

// hàm post CRUD
let postCRUD = async (req, res) => {
    try {
        let message = await CRUDService.createNewUser(req.body);

        console.log(message);

        return res.send('Post crud to server');

    } catch (e) {
        console.log(e);
    }
};

// hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
    try {
        let userId = req.query.id;

        if (userId) {
            let userData = await CRUDService.getUserInfoById(userId);

            console.log('-----');
            console.log(userData);
            console.log('-----');

            return res.render('users/editUser.ejs', {
                data: userData
            });
        } else {
            return res.send('không lấy được id');
        }

    } catch (e) {
        console.log(e);
    }
};

// hàm update (put CRUD)
let putCRUD = async (req, res) => {
    try {
        let data = req.body;

        let data1 = await CRUDService.updateUser(data);

        return res.render('users/findAllUser.ejs', {
            datalist: data1
        });

    } catch (e) {
        console.log(e);
    }
};

// hàm delete CRUD
let deleteCRUD = async (req, res) => {
    try {
        let id = req.query.id;

        if (id) {
            await CRUDService.deleteUserById(id);
            return res.send('Deleted!!!!!!!!!!');
        } else {
            return res.send('Not find user');
        }

    } catch (e) {
        console.log(e);
    }
};

// export module
module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage,
    getCRUD: getCRUD,
    postCRUD: postCRUD,
    getFindAllCrud: getFindAllCrud,
    getEditCRUD: getEditCRUDhãy tạo các giao diện còn thiếu cho tôi, điều chỉnh các giao diện hiện tại luôn,
    putCRUD: putCRUD,
    deleteCRUD: deleteCRUD
};