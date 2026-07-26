const crypto = require('crypto');
const { Errors } = require('../utils/responses');

const SCALAR_FIELDS = [
  'salesEmail', 'salesPhoneNumber', 'businessEmail', 'supportPhoneNumber',
  'facebookUrl', 'xUrl', 'instagramUrl', 'linkedinUrl', 'indiamartUrl',
];

class ContactInfoService {
  constructor({ repository }) {
    this.repo = repository;
  }

  async get() {
    return (await this.repo.get()) || {};
  }

  async update(data) {
    const existing = (await this.repo.get()) || {};
    for (const f of SCALAR_FIELDS) if (data[f] !== undefined) existing[f] = data[f];
    if (data.mainAddress !== undefined) existing.mainAddress = data.mainAddress;
    if (data.branches !== undefined) existing.branches = data.branches;
    return await this.repo.save(existing);
  }

  async addOffice(office) {
    if (!office || !office.branchName || !office.branchName.trim()) {
      throw Errors.validation('Branch name is required');
    }
    const info = (await this.repo.get()) || {};
    if (!Array.isArray(info.branches)) info.branches = [];
    if (!office.branchId || !office.branchId.trim()) office.branchId = crypto.randomUUID();
    info.branches.push(office);
    await this.repo.save(info);
    return office;
  }

  async updateOffice(branchId, officeData) {
    const info = await this.repo.get();
    if (!info || !Array.isArray(info.branches)) throw Errors.notFound('No offices found');
    const idx = info.branches.findIndex(o => o.branchId === branchId);
    if (idx === -1) throw Errors.notFound(`Office not found with branchId: ${branchId}`);

    const existing = info.branches[idx];
    const fields = ['branchName', 'addressLine1', 'addressLine2', 'city', 'state', 'mapUrl', 'phoneNumber'];
    for (const f of fields) {
      if (officeData[f] !== undefined && officeData[f] !== null) existing[f] = officeData[f];
    }
    if (officeData.pincode !== undefined && officeData.pincode !== 0) existing.pincode = officeData.pincode;

    await this.repo.save(info);
    return existing;
  }

  async deleteOffice(branchId) {
    const info = await this.repo.get();
    if (!info || !Array.isArray(info.branches)) throw Errors.notFound('No offices found');
    const before = info.branches.length;
    info.branches = info.branches.filter(o => o.branchId !== branchId);
    if (info.branches.length === before) throw Errors.notFound(`Office not found with branchId: ${branchId}`);
    await this.repo.save(info);
  }
}

module.exports = ContactInfoService;