module.exports = {
    ConvertTitleToSlug: function (title) {
        if (!title) return "";
        
        // 1. Chuyển sang chữ thường
        let result = title.toLowerCase();

        // 2. Loại bỏ dấu tiếng Việt
        result = result.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
        result = result.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
        result = result.replace(/ì|í|ị|ỉ|ĩ/g, "i");
        result = result.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
        result = result.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
        result = result.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
        result = result.replace(/đ/g, "d");

        // 3. Thay thế các ký tự đặc biệt (@, #, !, ...) bằng dấu gạch ngang
        // Bước này bây giờ sẽ không còn ảnh hưởng đến chữ tiếng Việt vì dấu đã bị loại bỏ ở bước 2
        result = result.replace(/[^a-z0-9\s]/g, '-');

        // 4. Thay thế khoảng trắng bằng dấu gạch ngang
        result = result.replace(/\s+/g, '-');

        // 5. Dọn dẹp: loại bỏ gạch ngang thừa ở đầu/cuối và các dấu gạch ngang bị lặp lại (---)
        result = result.replace(/-+/g, '-').replace(/^-+|-+$/g, '');

        return result; // Trả về kết quả cuối cùng
    }
}