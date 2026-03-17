<template>
  <v-row no-gutters>
    <v-col md="12" sm="12">
      <v-container fluid class="py-0">
        <v-row no-gutters>
          <v-col md="12" sm="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
              <v-col md="12" sm="12">
                <v-card outlined tile>
                  <v-container fluid class="py-0">
                    <v-row align="center" justify="space-between">
                      <v-col md="12" sm="12">
                        <v-select
                          dense
                          cache-items
                          hide-details
                          outlined
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('wh_type')"
                          :items="itemGroupList"
                          v-model="inputItemGroup"
                        ></v-select>
                      </v-col>
                    </v-row>
                    <v-row align="center" justify="space-between">
                      <v-col md="12" sm="12">
                        <v-text-field
                          clearable
                          dense
                          hide-details
                          outlined
                          :label="$t('wh_name')"
                          v-model="inputWHName"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                    <v-row align="center" justify="space-between">
                      <v-col md="12" sm="12" class="text-right">
                        <v-btn
                          class="btn"
                          tile
                          dark
                          :color="currentTheme"
                          @click="onClick('btnSearch')"
                        >
                          <v-icon>mdi-magnify</v-icon>
                        </v-btn>
                      </v-col>
                    </v-row>
                  </v-container>
                </v-card>
              </v-col>
            </v-row>














            <!-- Data Table -->
            <v-row align="center" justify="center">
              <v-col md="12" sm="12" class="p-5">
                <v-card outlined tile v-resize="onResize">
                  <DxDataGrid
                    column-resizing-mode="widget"
                    ref="whMasterDataGrid"
                    :allow-column-resizing="true"
                    :cache-enabled="false"
                    :column-auto-width="$vuetify.breakpoint.smAndDown"
                    :data-source="whMasterList"
                    :height="limitHeightMaster"
                    :no-data-text="$t('no_data', 'common')"
                    :show-borders="true"
                    :show-column-lines="true"
                    :show-row-lines="true"
                    @selection-changed="selectionChangedMaster"
                  >
                    <DxColumn data-field="WH_ID" :caption="$t('wh_id')"></DxColumn>
                    <DxColumn data-field="WH_NAME" :caption="$t('wh_name')"></DxColumn>
                    <DxColumn data-field="STRG_NAME" :caption="$t('wh_type')"></DxColumn>
                    <DxSelection mode="single" show-check-boxes-mode="none" />
                  </DxDataGrid>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-col>
  </v-row>
</template>

<script>
</script>
