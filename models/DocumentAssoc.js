
const mongoose = require("mongoose");

const documentAssocSchema = new mongoose.Schema(
  {
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    workspaceID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },

    documentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "documents",
      required: true,
    },
  },
  { timestamps: true }
);

documentAssocSchema.index(
  { workspaceID: 1, documentID: 1 },
  { unique: true }
);

const DocumentAssoc = mongoose.model(
  "documentAssoc",
  documentAssocSchema
);

module.exports = DocumentAssoc;
