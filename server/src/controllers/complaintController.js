const prisma = require('../prisma');

exports.createComplaint = async (req, res) => {
  const { content, citizenId } = req.body;
  try {
    const complaint = await prisma.complaint.create({
      data: { content, citizenId: parseInt(citizenId) }
    });
    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      include: { citizen: { select: { name: true, nid: true } }, officer: { select: { name: true } } }
    });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.replyComplaint = async (req, res) => {
  const { id } = req.params;
  const { reply } = req.body;
  
  try {
    const complaint = await prisma.complaint.update({
      where: { id: parseInt(id) },
      data: { reply, officerId: req.user.id }
    });
    res.json({ message: 'Replied successfully', complaint });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};