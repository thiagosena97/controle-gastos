import { Email } from '../value-objects/Email';

export interface UserProps {
  id: string;
  email: Email;
  createdAt: Date;
}

export class User {
  readonly id: string;
  readonly email: Email;
  readonly createdAt: Date;

  constructor(props: UserProps) {
    this.id = props.id;
    this.email = props.email;
    this.createdAt = props.createdAt;
  }
}
