import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'linkedInPost',
    title: 'LinkedIn Post',
      type: 'document',
        fields: [
            defineField({
                  name: 'postText',
                        title: 'Post Text',
                              description: 'Copy-paste the main text from the LinkedIn post here.',
                                    type: 'text',
                                          validation: (Rule) => Rule.required(),
                                              }),
                                                  defineField({
                                                        name: 'postUrl',
                                                              title: 'Post URL',
                                                                    description: 'The direct link to the specific LinkedIn post.',
                                                                          type: 'url',
                                                                                validation: (Rule) => Rule.required(),
                                                                                    }),
                                                                                      ],
                                                                                      })