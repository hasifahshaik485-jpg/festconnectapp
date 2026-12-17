const userValidator = {
  $jsonSchema: {
    bsonType: 'object',
    required: ['name', 'email', 'passwordHash', 'role', 'createdAt', 'updatedAt'],
    properties: {
      name: { bsonType: 'string', minLength: 2, maxLength: 100 },
      email: { bsonType: 'string', maxLength: 254, pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' },
      passwordHash: { bsonType: 'string' },
      role: { enum: ['attendee', 'organizer'] },
      createdAt: { bsonType: 'date' },
      updatedAt: { bsonType: 'date' }
    }
  }
};

const eventValidator = {
  $jsonSchema: {
    bsonType: 'object',
    required: [
      'title', 'description', 'date', 'startTime', 'endTime', 'category',
      'area', 'venue', 'price', 'imageUrl', 'organizer', 'createdBy', 'createdAt', 'updatedAt'
    ],
    properties: {
      title: { bsonType: 'string', minLength: 3, maxLength: 140 },
      description: { bsonType: 'string', minLength: 10, maxLength: 4000 },
      date: { bsonType: 'date' },
      startTime: { bsonType: 'string', maxLength: 20 },
      endTime: { bsonType: 'string', maxLength: 20 },
      category: { enum: ['Pop Culture', 'Markets', 'Music', 'Wellness', 'Technology', 'Food & Drink', 'Arts'] },
      area: { bsonType: 'string', minLength: 2, maxLength: 100 },
      venue: { bsonType: 'string', minLength: 2, maxLength: 180 },
      price: { bsonType: ['double', 'int', 'long', 'decimal'], minimum: 0 },
      imageUrl: { bsonType: 'string', maxLength: 2048 },
      organizer: { bsonType: 'string', minLength: 2, maxLength: 100 },
      createdBy: { bsonType: 'objectId' },
      createdAt: { bsonType: 'date' },
      updatedAt: { bsonType: 'date' }
    }
  }
};

async function ensureCollection(db, name, validator) {
  const exists = await db.listCollections({ name }, { nameOnly: true }).hasNext();
  if (!exists) await db.createCollection(name);
  await db.command({
    collMod: name,
    validator,
    validationLevel: 'moderate',
    validationAction: 'error'
  });
}

module.exports = {
  async up(db) {
    await ensureCollection(db, 'users', userValidator);
    await ensureCollection(db, 'events', eventValidator);

    await db.collection('users').createIndex(
      { email: 1 },
      { name: 'email_1', unique: true }
    );
    await db.collection('events').createIndex(
      { date: 1, createdAt: -1 },
      { name: 'date_createdAt' }
    );
    await db.collection('events').createIndex(
      { date: 1 },
      { name: 'date_1' }
    );
    await db.collection('events').createIndex(
      { category: 1 },
      { name: 'category_1' }
    );
    await db.collection('events').createIndex(
      { area: 1 },
      { name: 'area_1' }
    );
    await db.collection('events').createIndex(
      { createdBy: 1 },
      { name: 'createdBy_1' }
    );
  },

  async down(db) {
    await db.command({ collMod: 'users', validator: {} });
    await db.command({ collMod: 'events', validator: {} });
    await db.collection('users').dropIndex('email_1');
    await db.collection('events').dropIndex('date_createdAt');
    await db.collection('events').dropIndex('date_1');
    await db.collection('events').dropIndex('category_1');
    await db.collection('events').dropIndex('area_1');
    await db.collection('events').dropIndex('createdBy_1');
  }
};
