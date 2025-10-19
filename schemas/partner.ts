import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'partner',
    title: 'Partner',
      type: 'document',
        fields: [
            defineField({
                  name: 'name',
                        title: 'Partner Name',
                              type: 'string',
                                    validation: (Rule) => Rule.required(),
                                        }),
                                            defineField({
                                                  name: 'logo',
                                                        title: 'Logo',
                                                              type: 'image',
                                                                    validation: (Rule) => Rule.required(),
                                                                        }),
                                                                            defineField({
                                                                                  name: 'websiteUrl',
                                                                                        title: 'Website URL',
                                                                                              type: 'url',
                                                                                                    validation: (Rule) => Rule.required(),
                                                                                                        }),
                                                                                                          ],
                                                                                                          })