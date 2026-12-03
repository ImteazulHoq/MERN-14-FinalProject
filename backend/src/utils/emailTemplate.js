const emailTemplate = ({ resetLink }) => `<p>Reset your password: <a href="${resetLink}">Reset link</a></p>`;
module.exports = { emailTemplate };
