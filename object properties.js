// Example: property flags and descriptors in JavaScript
const user = {
  firstName: 'Santan'
};

// Define a regular data property with flags
Object.defineProperty(user, 'lastName', {
  value: 'kimcie',
  writable: false,      // cannot be changed by assignment
  enumerable: true,     // shows up in for...in and Object.keys
  configurable: false   // cannot be deleted or reconfigured
});

// Define a getter/setter property for computed fullName
Object.defineProperty(user, 'fullName', {
  get() {
    return `${this.firstName} ${this.lastName}`;
  },
  set(value) {
    const [first, ...rest] = value.split(' ');
    this.firstName = first;
    this.lastName = rest.join(' ') || this.lastName;
  },
  enumerable: true,
  configurable: true
});

console.log('user:', user);
console.log('fullName:', user.fullName);

// Inspect descriptors
console.log('lastName descriptor:', Object.getOwnPropertyDescriptor(user, 'lastName'));
console.log('fullName descriptor:', Object.getOwnPropertyDescriptor(user, 'fullName'));

// Try modifying writable property
user.lastName = 'Smith';
console.log('after assignment lastName:', user.lastName);

// Use setter to update firstName and lastName
user.fullName = 'Anna Lee';
console.log('after setter fullName:', user.fullName);
console.log('user object after setter:', user);

// Show enumerable properties
console.log('keys:', Object.keys(user));
for (const key in user) {
  console.log('for...in key:', key);
}
