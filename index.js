require('dotenv').config()
const express = require('express');
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

// dependency
app.use(cors());
app.use(express.json())


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.1l01jrg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // this need to comment out before deployment
    await client.connect();

    const groupsCollection = client.db('groupDB').collection('groups')

    app.post('/groups', async (req, res) => {
      const newGroups = req.body;
      console.log(newGroups);
      const result = await groupsCollection.insertOne(newGroups)
      res.send(result)
    })

    app.get('/groups/:id', async (req, res) => {
      const id = req.params.id
      const query = { _id: new ObjectId(id) }
      const result = await groupsCollection.findOne(query)
      res.send(result)
    })

    app.get('/groups', async (req, res) => {
      const result = await groupsCollection.find().toArray();
      res.send(result)
    })

    app.get('/myGroups', async (req, res) => {
      const email = req.query.email;
      let query = {};
      if (email) {
        query = { userEmail: email };
      }
      const result = await groupsCollection.find(query).toArray();
      res.send(result);
    });

    app.put('/groups/:id', async (req, res) => {
      const id = req.params.id
      const filter = { _id: new ObjectId(id) }
      const options = { upsert: true };
      const updatedGroup = req.body;
      const updatedDoc = {
        $set: updatedGroup
      }
      const result = await groupsCollection.updateOne(filter, updatedDoc, options)
      res.send(result)
    })

    app.delete('/myGroups/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await groupsCollection.deleteOne(query)
      res.send(result)
    })

    app.get('/api/category', async (req, res) => {
      try {
        const categories = await groupsCollection.aggregate([
          { $group: { _id: "$category" } },
          { $project: { _id: 0, category: "$_id" } },
          { $limit: 4 }
        ]).toArray();

        res.json(categories.map(c => c.category));
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch categories" });
      }
    });

    app.get('/groups/by-category', async (req, res) => {
      const { category } = req.query;
      if (!category) return res.status(400).json({ message: "Category is required" });

      try {
        const groups = await groupsCollection.find({ category }).toArray();
        res.json(groups);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch groups" });
      }
    });



    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('HobbyHub server is getting started!')
})
app.listen(port, () => {
  console.log(`HobbyHub server is running on port ${port}`)
})