/**
 * Author Value Object
 * Immutable representation of an article author
 */
export class Author {
  constructor(name, email, bio = '') {
    this.#validateName(name)
    this.#validateEmail(email)
    this.#validateBio(bio)

    this.name = name
    this.email = email
    this.bio = bio
    Object.freeze(this)
  }

  #validateName(name) {
    if (!name || typeof name !== 'string') {
      throw new Error('Author name must be a non-empty string')
    }
    if (name.length < 2 || name.length > 100) {
      throw new Error('Author name must be between 2 and 100 characters')
    }
  }

  #validateEmail(email) {
    if (!email || typeof email !== 'string') {
      throw new Error('Author email must be a non-empty string')
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format')
    }
  }

  #validateBio(bio) {
    if (typeof bio !== 'string') {
      throw new Error('Author bio must be a string')
    }
    if (bio.length > 500) {
      throw new Error('Author bio must not exceed 500 characters')
    }
  }

  equals(other) {
    if (!(other instanceof Author)) {
      return false
    }
    return this.name === other.name &&
           this.email === other.email &&
           this.bio === other.bio
  }

  toString() {
    return `${this.name} <${this.email}>`
  }
}