import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'

import teamMember from './schemas/teamMember'
import partner from './schemas/partner'
import linkedInPost from './schemas/linkedInPost'
import page from './schemas/page'
import heroSection from './schemas/heroSection'
import featureListSection from './schemas/featureListSection'

export default defineConfig({
  name: 'default',
    title: 'C-Square Website Studio',

      // Paste your actual Project ID here
        projectId: 'kwb9x7v7', 
          dataset: 'production',

            plugins: [deskTool(), visionTool()],

              schema: {
                  types: [
                        page,
                              teamMember,
                                    partner,
                                          linkedInPost,
                                                heroSection,
                                                      featureListSection,
                                                          ],
                                                            },
                                                            })
