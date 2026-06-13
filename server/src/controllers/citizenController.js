const prisma = require('../prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { nid, name, age, address, latitude, longitude, profession, email, password, affiliation, role } = req.body;

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        nid,
        name,
        age: parseInt(age),
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        profession,
        email,
        password: hashedPassword,
        affiliation,
        role: role || 'CITIZEN'
      }
    });

    res.status(201).json({ message: 'User registered successfully', userId: user.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ error: 'Email not found.' });
    if (!user.isActive) return res.status(403).json({ error: 'Account deactivated.' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid password.' });

    const token = jwt.sign({ id: user.id, nid: user.nid, role: user.role }, process.env.SECRET_KEY || 'SLBFE_SUPER_SECRET_KEY', { expiresIn: '1d' });
    res.json({ token, role: user.role, nid: user.nid, userId: user.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /citizens/:nid - Job seekers update qualifications and upload certificates
exports.updateQualifications = async (req, res) => {
  const { nid } = req.params;
  const { qualifications } = req.body;

  try {
    // If request contains file (handling multipart upload via separate endpoint/middleware, but for text data we update here)
    if (qualifications) {
      const updatedUser = await prisma.user.update({
        where: { nid },
        data: { qualifications }
      });
      return res.json({ message: 'Qualifications updated', user: { nid: updatedUser.nid, qualifications: updatedUser.qualifications } });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT /citizens/:nid/documents - Handle specific file upload
exports.uploadDocument = async (req, res) => {
  const { nid } = req.params;
  const { type } = req.body; // e.g. CV, BIRTH_CERTIFICATE, PASSPORT

  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  try {
    const user = await prisma.user.findUnique({ where: { nid } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const document = await prisma.document.create({
      data: {
        type: type || 'UNKNOWN',
        filePath: req.file.path,
        userId: user.id
      }
    });

    res.json({ message: 'Document uploaded successfully', document });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /citizens/:nid - Officers should access any citizen's information
exports.getCitizenByNid = async (req, res) => {
  const { nid } = req.params;

  try {
    const user = await prisma.user.findUnique({
      where: { nid },
      include: { documents: true, contacts: true, complaints: true }
    });

    if (!user) return res.status(404).json({ error: 'Citizen not found' });
    delete user.password; // Omit password
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /citizens/:nid/verify - Officers should be able to verify the information
exports.verifyCitizen = async (req, res) => {
  const { nid } = req.params;
  const { isVerified } = req.body; // true / false

  try {
    const user = await prisma.user.update({
      where: { nid },
      data: { isVerified: isVerified !== undefined ? isVerified : true }
    });
    res.json({ message: 'Verification status updated', isVerified: user.isVerified });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /citizens/find/:qualifications - Companies can find candidates
exports.findCitizens = async (req, res) => {
  const { qs } = req.query; // e.g. ?qs=developer

  try {
    const users = await prisma.user.findMany({
      where: {
        role: 'CITIZEN',
        isActive: true,
        qualifications: { contains: qs || '' }
      },
      select: { nid: true, name: true, profession: true, qualifications: true, isVerified: true, email: true }
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /citizens/:nid - SLBFE staff can deactivate account
exports.deactivateCitizen = async (req, res) => {
  const { nid } = req.params;
  try {
    const user = await prisma.user.update({
      where: { nid },
      data: { isActive: false }
    });
    res.json({ message: 'Account deactivated logically.', nid: user.nid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /citizens/:nid/contacts
exports.getContacts = async (req, res) => {
    const { nid } = req.params;
    try {
        const user = await prisma.user.findUnique({
            where: { nid },
            include: { contacts: true }
        });
        if (!user) return res.status(404).json({ error: 'Citizen not found' });
        res.json(user.contacts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// POST /citizens/:nid/location - Current location update
exports.updateLocation = async (req, res) => {
  const { nid } = req.params;
  const { latitude, longitude } = req.body;

  try {
    await prisma.user.update({
      where: { nid },
      data: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) }
    });
    res.json({ message: 'Location updated.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};