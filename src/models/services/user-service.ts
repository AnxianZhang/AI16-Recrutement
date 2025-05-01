import { Ai16Exception } from '../../helpers/types/http-response/ai16-Exception';
import { HttpError } from '../../helpers/types/http-response/http-status';
import { UserType } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';

export const checkIsUserRecruiterInOrganization = async (email: string, siren: string): Promise<void> => {
    const user = await UserRepository.getUserByEmail(email);
    if(user?.userType === UserType.administrator) { return; }
    
    if(user === undefined || user.siren === undefined || user.siren !== siren) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: 'User is not recruiter in the organization',
        });
    }
}