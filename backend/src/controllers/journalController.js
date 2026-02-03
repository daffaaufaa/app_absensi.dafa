const Journal = require('../models/Journal');

const createJournal = async (req, res) => {
  try {
    const { class: className, time, location, description } = req.body;
    const teacherId = req.user.id;

    if (!className || !time || !location || !description) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const journal = new Journal({
      teacherId,
      class: className,
      time,
      location,
      description
    });

    await journal.save();

    res.status(201).json({
      message: 'Journal entry created successfully',
      journal
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyJournals = async (req, res) => {
  try {
    const teacherId = req.user.id;
    const { startDate, endDate } = req.query;

    let query = { teacherId };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(new Date(endDate).getTime() + 86400000)
      };
    } else {
      // Get last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      query.date = { $gte: thirtyDaysAgo };
    }

    const journals = await Journal.find(query).sort({ date: -1 });
    res.json(journals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateJournal = async (req, res) => {
  try {
    const { journalId } = req.params;
    const { class: className, time, location, description } = req.body;

    const journal = await Journal.findByIdAndUpdate(
      journalId,
      { class: className, time, location, description },
      { new: true }
    );

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    res.json({
      message: 'Journal updated successfully',
      journal
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteJournal = async (req, res) => {
  try {
    const { journalId } = req.params;

    const journal = await Journal.findByIdAndDelete(journalId);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    res.json({ message: 'Journal deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createJournal,
  getMyJournals,
  updateJournal,
  deleteJournal
};
