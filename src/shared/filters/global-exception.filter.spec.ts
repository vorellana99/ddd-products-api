import { ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { GlobalExceptionFilter } from './global-exception.filter';
import { DomainException } from '@shared/domain/exceptions/domain.exception';
import { DomainNotFoundException } from '@shared/domain/exceptions/not-found.exception';
import { DomainConflictException } from '@shared/domain/exceptions/conflict.exception';

// Concrete subclasses (base classes are abstract)
class TestDomainException extends DomainException {}
class TestNotFoundException extends DomainNotFoundException {}
class TestConflictException extends DomainConflictException {}

const buildHost = () => {
  const mockJson = jest.fn();
  const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
  const mockResponse = { status: mockStatus };
  const mockSwitchToHttp = {
    getResponse: jest.fn().mockReturnValue(mockResponse),
  };
  const host = {
    switchToHttp: jest.fn().mockReturnValue(mockSwitchToHttp),
  } as unknown as ArgumentsHost;

  return { host, mockStatus, mockJson };
};

describe('GlobalExceptionFilter', () => {
  let filter: GlobalExceptionFilter;

  beforeEach(() => {
    filter = new GlobalExceptionFilter();
    jest.spyOn(filter['logger'], 'error').mockImplementation(() => undefined);
  });

  it('maps DomainNotFoundException to 404', () => {
    const { host, mockStatus, mockJson } = buildHost();
    const exception = new TestNotFoundException('Resource not found');

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.NOT_FOUND,
        error: 'Not Found',
        message: 'Resource not found',
      }),
    );
  });

  it('maps DomainConflictException to 409', () => {
    const { host, mockStatus, mockJson } = buildHost();
    const exception = new TestConflictException('Already exists');

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.CONFLICT);
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        message: 'Already exists',
      }),
    );
  });

  it('maps DomainException to 422', () => {
    const { host, mockStatus, mockJson } = buildHost();
    const exception = new TestDomainException('Invalid domain state');

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.UNPROCESSABLE_ENTITY);
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        error: 'Unprocessable Entity',
        message: 'Invalid domain state',
      }),
    );
  });

  it('passes through HttpException with its own status', () => {
    const { host, mockStatus, mockJson } = buildHost();
    const body = { statusCode: 400, message: 'Bad Request' };
    const exception = new HttpException(body, HttpStatus.BAD_REQUEST);

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
    expect(mockJson).toHaveBeenCalledWith(body);
  });

  it('maps a plain Error to 422', () => {
    const { host, mockStatus, mockJson } = buildHost();
    const exception = new Error('Something went wrong');

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.UNPROCESSABLE_ENTITY);
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        message: 'Something went wrong',
      }),
    );
  });

  it('maps unknown errors to 500', () => {
    const { host, mockStatus, mockJson } = buildHost();

    filter.catch({ notAnError: true }, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        error: 'Internal Server Error',
      }),
    );
  });

  it('DomainNotFoundException takes priority over DomainException', () => {
    const { host, mockStatus } = buildHost();
    const exception = new TestNotFoundException('Not found');

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
  });

  it('DomainConflictException takes priority over DomainException', () => {
    const { host, mockStatus } = buildHost();
    const exception = new TestConflictException('Conflict');

    filter.catch(exception, host);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.CONFLICT);
  });
});
