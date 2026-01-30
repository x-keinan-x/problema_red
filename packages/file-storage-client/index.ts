import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

import { DownloadFileArgs, UploadFileArgs } from './types'

const SIGNED_URL_EXPIRATION_SECONDS = 3600

export class FileStorageClientRepository {
  private s3Client
  private stageBucket

  constructor() {
    this.stageBucket = `red-de-alimentos-storage-${process.env.STAGE}`
    this.s3Client = new S3Client({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
      },
    })
  }

  uploadFile = async (args: UploadFileArgs) => {
    const { key, file, metadata } = args

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const params = {
      Bucket: this.stageBucket,
      Key: key,
      Body: buffer,
      Metadata: metadata,
    }

    const command = new PutObjectCommand(params)

    const data = await this.s3Client.send(command)

    return data
  }


  deleteFile = async (args: DownloadFileArgs) => {
    const { key } = args

    const params = {
      Bucket: this.stageBucket,
      Key: key,
    }

    const command = new DeleteObjectCommand(params)

    await this.s3Client.send(command)
  }

  getSignedUrl = async (args: DownloadFileArgs) => {
    const { key } = args

    const params = {
      Bucket: this.stageBucket,
      Key: key,
    }
    const command = new GetObjectCommand(params)
    const signedUrl = await getSignedUrl(this.s3Client, command, { expiresIn: SIGNED_URL_EXPIRATION_SECONDS })

    return signedUrl
  }

  getViewSignedUrl = async (args: DownloadFileArgs) => {
    const { key } = args

    const params = {
      Bucket: this.stageBucket,
      Key: key,
      ResponseContentDisposition: 'inline',
      ResponseContentType: 'application/pdf',
    }
    const command = new GetObjectCommand(params)
    const signedUrl = await getSignedUrl(this.s3Client, command, { expiresIn: SIGNED_URL_EXPIRATION_SECONDS })

    return signedUrl
  }

  getFileUrlFromKey = (key: string): string => {
    const region = process.env.AWS_REGION

    return `https://${this.stageBucket}.s3.${region}.amazonaws.com/${key}`
  }

  getKeyFromFileUrl = (fileUrl: string): string => {
    return fileUrl.split('.amazonaws.com/')[1]
  }

  getFilenameFromFileUrl = (fileUrl: string): string => {
    return fileUrl.split('/').pop() || ''
  }

  generateSocialOrganizationDocumentKey = (requestId: string, documentType: string, file: File): string => {
    const basePath = 'social-organization-documents'
    const fileExtension = file.type.split('/')[1]
    const documentTypeName = `${documentType}.${fileExtension}`
    
    return `${basePath}/${requestId}/${documentTypeName}`
  }

  generateOfferorCertificateDocumentKey = (offerorId: string): string => {
    const basePath = 'offeror-certificate-documents'
    const documentId = `${crypto.randomUUID()}.pdf`
    
    return `${basePath}/${offerorId}/${documentId}`
  }
}
