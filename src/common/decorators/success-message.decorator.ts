// import { SetMetadata } from '@nestjs/common';

import { Reflector } from '@nestjs/core';

// export const SUCCESS_MESSAGE_KEY = 'success_message';

// export const SuccessMessage = (message: string) => {
//   return SetMetadata(SUCCESS_MESSAGE_KEY, message);
// };

export const SuccessMessage = Reflector.createDecorator<string>();
