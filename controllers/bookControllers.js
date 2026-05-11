const bookModel = require("./../models/bookModel");

class ApiFeatures {
  constructor(query, queryParams) {
    this.query = query;
    this.queryParams = queryParams;
  }

  filter() {
    let clonedQuery = { ...this.queryParams };
    const excluded = ["fields", "sort", "page", "limit"];

    excluded.forEach((excluded) => delete clonedQuery[excluded]);
    let queryStr = JSON.stringify(clonedQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);
    this.query = this.query.find(JSON.parse(queryStr));

    return this;
  }

  sort() {
    let sortStr = this.queryParams.sort;
    sortStr = sortStr?.split(",").join(" ");

    if (sortStr) {
      this.query = this.query.sort(sortStr);
    } else {
      this.query = this.query.sort("name");
    }

    return this;
  }

  getFields() {
    let fieldsStr = this.queryParams.fields;

    if (fieldsStr) {
      fieldsStr = fieldsStr.split(",").join(" ");
      this.query = this.query.select(fieldsStr);
    } else {
      this.query = this.query.select("name");
    }
    return this;
  }

  getPages() {
    const page = this.queryParams.page;
    const limit = this.queryParams.limit;

    if (page) {
      const toSkip = (page - 1) * limit;
      this.query = this.query.skip(toSkip).limit(limit);
    } else {
      this.query = this.query.skip(0).limit(5);
    }
    return this;
  }
}

exports.getBooks = async (req, res) => {
  try {
    const books = bookModel.find();
    const apiFeatures = new ApiFeatures(books, req.query);

    const finalBooks = await apiFeatures.filter().sort().getFields().getPages()
      .query;

    res.status(200).json({
      status: "success",
      data: {
        finalBooks,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const bookId = req.params.id;
    const book = await bookModel.findById(bookId);

    res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const updatedBook = await bookModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );
    res.status(200).json({
      status: "success",
      data: {
        updatedBook,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await bookModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createBook = async (req, res) => {
  try {
    const newBook = await bookModel.create(req.body);

    res.status(200).json({
      status: "success",
      data: {
        newBook,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

//aggregation pipeline

exports.getBookStats = async (req, res) => {
  try {
    const stats = await bookModel.aggregate([
      {
        $match: { ratingsAverage: { $gte: 4.0 } },
      },

      {
        $group: {
          _id: { $toUpper: "$genre" },
          numBooks: { $sum: 1 },
          avgPrice: { $avg: "$price" },
          minPrice: { $min: "$price" },
          maxPrice: { $max: "$price" },
          avgRating: { $avg: "$ratingsAverage" },
          totalRatings: { $sum: "$ratingsQuantity" },
        },
      },

      {
        $sort: { avgPrice: -1 },
      },
    ]);

    res.status(200).json({
      status: "success",
      data: {
        stats,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
