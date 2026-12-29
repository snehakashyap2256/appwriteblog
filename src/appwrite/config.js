
import { Client, ID, TablesDB, Storage, Query } from "appwrite";
import conf from "../conf/conf";

export class Service {
  client = new Client();
  databases;
  storage;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new TablesDB(this.client);
    this.storage = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    return await this.databases.createRow({
      databaseId: conf.appwriteDatabaseId,
      tableId: conf.appwriteCollectionId,
      rowId: slug,
      data: {
        title,
        content,
        featuredImage,
        status,
        userId,
      },
    });
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    return await this.databases.updateRow({
      databaseId: conf.appwriteDatabaseId,
      tableId: conf.appwriteCollectionId,
      rowId: slug,
      data: {
        title,
        content,
        featuredImage,
        status,
      },
    });
  }

  async deletePost(slug) {
    return await this.databases.deleteRow({
      databaseId: conf.appwriteDatabaseId,
      tableId: conf.appwriteCollectionId,
      rowId: slug,
    });
  }

  async getPost(slug) {
    return await this.databases.getRow({
      databaseId: conf.appwriteDatabaseId,
      tableId: conf.appwriteCollectionId,
      rowId: slug,
    });
  }

 async getPosts(queries = []) {
    return await this.databases.listRows({
        databaseId: conf.appwriteDatabaseId,
        tableId: conf.appwriteCollectionId,
        queries: [
            Query.equal("status", "active"),
            ...queries
        ],
    })
}

  async uploadFile(file) {
    return await this.storage.createFile({
      bucketId: conf.appwriteBucketId,
      fileId: ID.unique(),
      file,
    });
  }

  async deleteFile(fileId) {
    return await this.storage.deleteFile({
      bucketId: conf.appwriteBucketId,
      fileId,
    });
  }

 getFilePreview(fileId) {
  return this.storage.getFileView({
        bucketId: conf.appwriteBucketId,
        fileId: fileId,
    });
}
}



const service = new Service();

export default service;