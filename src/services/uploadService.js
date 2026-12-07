import axiosService from './axiosService';

const saf = 'user/upload/'

export const uploadProfile = ({ file, onProgress, onSuccess, onError }) => {
  const formData = new FormData()
  formData.append('file', file)

  return axiosService.post(saf + 'createProfile', formData, {
    onUploadProgress: (e) => {
      if (e.total && onProgress) {
        onProgress(Math.round((e.loaded * 100) / e.total))
      }
    }
  })
    .then(res => {
      onSuccess && onSuccess(res.data)
      return res
    })
    .catch(err => {
      onError && onError(err)
      throw err
    })
}

export const uploadFile = ({ file, onProgress, onSuccess, onError }) => {
  const formData = new FormData()
  formData.append('file', file)

  return axiosService.post(saf + 'createDocument', formData, {
    onUploadProgress: (e) => {
      if (e.total && onProgress) {
        onProgress(Math.round((e.loaded * 100) / e.total))
      }
    }
  })
    .then(res => {
      onSuccess && onSuccess(res.data)
      return res
    })
    .catch(err => {
      onError && onError(err)
      throw err
    })
}