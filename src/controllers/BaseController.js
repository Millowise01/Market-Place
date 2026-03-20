class BaseController {
    constructor(model) {
        this.model = model;
    }

    create = async (req, res) => {
        try {
            const document = new this.model(req.body);
            await document.save();
            res.status(201).send(document);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    getAll = async (req, res) => {
        try {
            const documents = await this.model.find({});
            res.send(documents);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    getById = async (req, res) => {
        try {
            const document = await this.model.findById(req.params.id);
            if (!document) {
                return res.status(404).send();
            }
            res.send(document);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    update = async (req, res) => {
        try {
            const document = await this.model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!document) {
                return res.status(404).send();
            }
            res.send(document);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    delete = async (req, res) => {
        try {
            const document = await this.model.findByIdAndDelete(req.params.id);
            if (!document) {
                return res.status(404).send();
            }
            res.send(document);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = BaseController;