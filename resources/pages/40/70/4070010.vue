<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row dense align="center" justify="space-between" class="pa-2" no-gutters>
      <v-card>
        <v-col md="12" class="d-flex align-center">
          <v-select
            :label="$t('407010534')"
            v-model="lstCompany_p"
            :items="itemCompany_P"
            item-text="PARTNER_NAME"
            item-value="PK"
            persistent-hint
            :disabled="isProcessing"
            dense
            hide-details
            class="pr-2"
          ></v-select>
          <date-picker
            :label="$t('407010576')"
            @returnValue="txtFromDate_P = $event"
            :inputValue="txtFromDate_P"
          ></date-picker>
          <date-picker
            :label="$t('407010577')"
            @returnValue="txtToDate_P = $event"
            :inputValue="txtToDate_P"
          ></date-picker>
          <v-select
            v-model="lstFactoryP"
            :items="itemFactoryP"
            item-text="FACTORY_NAME"
            item-value="PK"
            :label="$t('407010540')"
            persistent-hint
            dense
            hide-details
            class="pl-2 pr-2"
          />
          <v-select
            v-model="lstProcess_P"
            :items="itemProcess_P"
            item-text="PROCESS_NAME"
            item-value="PK"
            :label="$t('407010580')"
            persistent-hint
            dense
            hide-details
            class="pr-2"
          />
          <v-btn
            small
            :disabled="isProcessing"
            dense
            @click="onLoad"
            class="pr-2"
            >Load</v-btn
          >
          <v-btn
            small
            :disabled="isProcessing"
            dense
            @click="onRelease"
            class="pr-2"
            >Release</v-btn
          >
          <v-btn small :disabled="isProcessing" dense @click="onConfirmALL"
            >Confirm</v-btn
          >
          <v-btn small :disabled="isProcessing" dense @click="onUnConfirmALL"
            >UnConfirm</v-btn
          >
        </v-col>
      </v-card>
    </v-row>
    <v-row no-gutters>
      <v-col :md="cols_left" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                  <date-picker
                    :label="$t('407010576')"
                    @returnValue="txtFromDate_S = $event"
                    :inputValue="txtFromDate_S"
                  ></date-picker>
                  <date-picker
                    :label="$t('407010577')"
                    @returnValue="txtToDate_S = $event"
                    :inputValue="txtToDate_S"
                  ></date-picker>
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="getDataGridLeft"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                </v-col>
              </v-row>

              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                  <v-select
                    :label="$t('407010534')"
                    v-model="lstCompanyS"
                    :items="itemCompanyS"
                    item-text="PARTNER_NAME"
                    item-value="PK"
                    persistent-hint
                    :disabled="isProcessing"
                    dense
                    hide-details
                  ></v-select>
                </v-col>
              </v-row>

              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                  <v-select
                    :label="$t('407010580')"
                    v-model="lstProcess_s"
                    :items="itemProcess_s"
                    item-text="PROCESS_NAME"
                    item-value="PK"
                    persistent-hint
                    :disabled="isProcessing"
                    dense
                    hide-details
                  ></v-select>
                </v-col>
              </v-row>

              <v-row
                align="center"
                justify="space-between"
                no-gutters
                class="py-1"
              >
                <v-col md="8" sm="8" lg="8" xl="8" cols="12" class="py-1">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('407010573')"
                    v-model="txtNO_S"
                  />
                </v-col>
                <v-col md="4" sm="4" lg="4" xl="4" cols="12" class="py-1">
                  <v-checkbox
                    dense
                    hide-details
                    class="mt-0"
                    :color="currentTheme"
                    :label="$t('407010595')"
                    v-model="chkUser"
                  />
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col md="12">
                  <DxDataGrid
                    column-resizing-mode="widget"
                    :allow-column-resizing="true"
                    :data-source="dataListLeft"
                    :height="heightGridLeft"
                    :row-alternation-enabled="true"
                    :show-borders="true"
                    :show-row-lines="true"
                    :no-data-text="$t('no_data', 'common')"
                    :loadPanel="{
                      enabled: true,
                      text: $t('is_loading', 'common')
                    }"
                    ref="grdLeft"
                    :column-auto-width="true"
                    dateSerializationFormat="yyyyMMdd"
                    @row-click="onSearchMaster"
                    @rowPrepared="OnRowPrepared"                                   
                  >
                    <DxKeyboardNavigation :edit-on-key-press="true" />
                    <DxColumn
                      data-field="STATUS_NM"
                      :allow-editing="false"
                      :caption="$t('407010589')"
                      :allow-filtering="false"
                    ></DxColumn>
                    <DxColumn
                      data-field="SLIP_NO"
                      :allow-editing="false"
                      :caption="$t('407010586')"
                      :allow-filtering="false"
                    ></DxColumn>
                    <DxColumn
                      data-field="CLOSE_DT"
                      :allow-editing="false"
                      :caption="$t('407010537')"
                      :allow-filtering="false"
                      data-type="date"
                    ></DxColumn>
                    <DxColumn
                      data-field="ERROR_YN"
                      :allow-editing="false"
                      :caption="$t('407010539')"
                      :allow-filtering="false"
                    ></DxColumn>
                    <DxColumn
                      data-field="PROCESS_NAME"
                      :allow-editing="false"
                      :caption="$t('407010580')"
                      :allow-filtering="false"
                    ></DxColumn>
                    <DxSelection mode="single" />
                    <DxFilterRow :visible="false" />
                    <DxPaging :enabled="false" />
                  </DxDataGrid>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="cols_right" class="pa-2">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="d-flex align-center">
              <v-btn
                class="ma-1 pr-1"
                icon
                tile
                color="success"
                @click="onShowLeft"
              >
                <v-icon>{{
                  this.isShowLeft == true
                    ? "mdi-arrow-left-thick"
                    : "mdi-arrow-right-thick"
                }}</v-icon>
              </v-btn>
              <v-text-field
                dense
                hide-details
                readonly
                :label="$t('407010586')"
                v-model="dataMaster.SLIP_NO"
                :clearable="false"
                class="pr-2"
              />
              <date-picker
                @returnValue="dataMaster.CLOSE_DT = $event"
                :label="$t('date')"
                :isDisabled="false"
                :inputValue="dataMaster.CLOSE_DT"
              />
              <v-select
                :label="$t('process')"
                v-model="dataMaster.TLG_PB_PROCESS_PK"
                :items="itemProcess_P2"
                item-text="PROCESS_NAME"
                item-value="PK"
                persistent-hint
                :disabled="isProcessing"
                dense
                hide-details
                readonly
                class="pl-2 pr-2"
              ></v-select>
              <v-select
                :label="$t('407010598')"
                v-model="dataMaster.TLG_PB_WORK_PROCESS_PK"
                :items="itemWorkProcess"
                item-text="WP_NAME"
                item-value="PK"
                persistent-hint
                :disabled="isProcessing"
                dense
                hide-details
                class="pr-2"
              ></v-select>
              <v-text-field
                dense
                hide-details
                readonly
                :label="$t('407010531')"
                v-model="dataMaster.CHARGER_NAME"
                class="pr-2"
                :clearable="false"
              />
              <v-text-field
                dense
                hide-details
                readonly
                :label="$t('407010532')"
                v-model="dataMaster.CLOSING_DATE"
                :clearable="false"
                class="pr-2"
              />
              <v-text-field
                dense
                hide-details
                readonly
                :label="$t('407010589')"
                v-model="dataMaster.STATUS_NM"
                :clearable="false"
              />
              <v-dialog v-model="dialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    small
                    :disabled="isProcessing"
                    v-bind="attrs"
                    v-on="on"
                    >{{ $t("407010566") }}</v-btn
                  >
                </template>

                <v-card outlined tile v-resize="onResize">
                  <v-card-title class="headline grey lighten-2"
                    >{{ $t("407010566") }}
                  </v-card-title>
                  <v-container fluid class="pt-0">
                    <v-row no-gutters align="center" justify="space-between">
                      <v-col cols="12">
                        <!-- Table -->
                        <v-row align="center" justify="center">
                          <v-col cols="12" class="py-0">
                            <v-card outlined tile v-resize="onResize">
                              <DxDataGrid
                                column-resizing-mode="widget"
                                :allow-column-resizing="true"
                                :data-source="dataList_melt_info"
                                :height="heightGrid_tab3"
                                :row-alternation-enabled="true"
                                :show-borders="true"
                                :show-row-lines="true"
                                :no-data-text="$t('no_data', 'common')"
                                ref="grdmelt_info"
                                :column-auto-width="true"
                                dateSerializationFormat="yyyyMMdd"
                              >
                                <DxColumn
                                  data-field="PRO_ITEM_CODE"
                                  :allow-editing="false"
                                  :caption="$t('407010578')"
                                  :allow-filtering="true"
                                ></DxColumn>
                                <DxColumn
                                  data-field="PRO_ITEM_NAME"
                                  :allow-editing="false"
                                  :caption="$t('407010579')"
                                  :allow-filtering="true"
                                ></DxColumn>
                                <DxColumn
                                  data-field="LOT_NO"
                                  :allow-editing="false"
                                  :caption="$t('407010555')"
                                  :allow-filtering="true"
                                ></DxColumn>
                                <DxColumn
                                  data-field="PRO_UOM"
                                  :allow-editing="false"
                                  :caption="$t('407010592')"
                                  :allow-filtering="false"
                                ></DxColumn>
                                <DxColumn
                                  data-field="SCRAP_QTY"
                                  :allow-editing="false"
                                  :caption="$t('407010585')"
                                  :allow-filtering="false"
                                  data-type="number"
                                ></DxColumn>
                                <DxColumn
                                  data-field="INPUT_ITEM_CODE"
                                  :allow-editing="false"
                                  :caption="$t('input item code')"
                                  :allow-filtering="true"
                                ></DxColumn>
                                <DxColumn
                                  data-field="INPUT_ITEM_NAME"
                                  :allow-editing="false"
                                  :caption="$t('407010549')"
                                  :allow-filtering="true"
                                ></DxColumn>
                                <DxColumn
                                  data-field="MAT_UOM"
                                  :allow-editing="false"
                                  :caption="$t('407010592')"
                                  :allow-filtering="false"
                                ></DxColumn>

                                <DxColumn
                                  data-field="NEED_CONS_QTY"
                                  :allow-editing="false"
                                  :caption="$t('need qty')"
                                  :allow-filtering="false"
                                  data-type="number"
                                  :format="gdpFormatNumber"
                                ></DxColumn>

                                <DxColumn
                                  data-field="MELT_MAT_QTY"
                                  :allow-editing="false"
                                  :caption="$t('407010567')"
                                  data-type="number"
                                  :format="gdpFormatNumber"
                                  :allow-filtering="false"
                                ></DxColumn>

                                <DxColumn
                                  data-field="WP_NAME"
                                  :allow-editing="false"
                                  :caption="$t('407010598')"
                                  :allow-filtering="false"
                                ></DxColumn>
                                <DxColumn
                                  data-field="WH_NAME"
                                  :allow-editing="false"
                                  :caption="$t('407010596')"
                                  :allow-filtering="false"
                                ></DxColumn>

                                <DxColumn
                                  data-field="TOTAL"
                                  :allow-editing="false"
                                  :visible="false"
                                  :caption="$t('total ')"
                                  :allow-filtering="false"
                                  :group-index="0"
                                ></DxColumn>

                                <DxSummary>
                                  <DxGroupItem
                                    column="SCRAP_QTY"
                                    summary-type="sum"
                                    :align-by-column="true"
                                    display-format="{0}"
                                    :value-format="gdpFormatNumber2"
                                  />
                                  <DxGroupItem
                                    column="NEED_CONS_QTY"
                                    summary-type="sum"
                                    :align-by-column="true"
                                    display-format="{0}"
                                    :value-format="gdpFormatNumber"
                                  />
                                  <DxGroupItem
                                    column="MELT_MAT_QTY"
                                    summary-type="sum"
                                    :align-by-column="true"
                                    display-format="{0}"
                                    :value-format="gdpFormatNumber"
                                  />
                                </DxSummary>
                                <DxFilterRow :visible="true" />
                                <DxColumnChooser
                                  :enabled="true"
                                  mode="select"
                                />
                                <DxExport
                                  :enabled="true"
                                  :allow-export-selected-data="true"
                                />

                                <DxPaging :enabled="false" />
                                <DxSelection mode="single" />
                                <DxEditing
                                  mode="cell"
                                  start-edit-action="dblClick"
                                  :allow-updating="false"
                                />
                              </DxDataGrid>
                            </v-card>
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>
                  </v-container>
                </v-card>
              </v-dialog>
            </v-col>
          </v-row>

          <v-row
            align="center"
            justify="space-between"
            no-gutters
            class="clsDetail"
          >
            <v-tabs
              center-active
              background-color="#BDBDBD"
              color="black"
              active-class="clsTabs"
              height="30px"
              v-model="idTab"
            >
              <v-tab key="0">{{ $t("1_product_wip_end") }}</v-tab>
              <v-tab key="1">{{ $t("2_line_input_mat_semi") }}</v-tab>
              <v-tab key="2">{{ $t("3_consumption_loading") }}</v-tab>
              <v-tab key="3">{{ $t("end_pro") }}</v-tab>
              <v-tab key="4">{{ $t("stock_mat") }}</v-tab>
              <v-tab key="5">{{ $t("5_summary") }}</v-tab>
              <v-tab-item key="0">
                <v-row
                  align="center"
                  justify="space-between"
                  no-gutters
                  class="pt-1"
                >
                  <v-col md="12" class="py-0" align="right"> </v-col>
                </v-row>
                <v-row no-gutters class="pb-2">
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DxDataGrid
                        column-resizing-mode="widget"
                        :allow-column-resizing="true"
                        :data-source="dataList_tab1_master"
                        :height="heightPW_Master"
                        :row-alternation-enabled="true"
                        :show-borders="true"
                        :show-row-lines="true"
                        :no-data-text="$t('no_data', 'common')"
                        ref="grdPW_Master"
                        :column-auto-width="true"
                        dateSerializationFormat="yyyyMMdd"
                        @cellPrepared="OncellPrepared_grid_master_tab1"
                        @rowPrepared="rowPreparedM_tab1"
                      >
                        <DxColumn
                          data-field="WP_NAME"
                          :allow-editing="false"
                          :caption="$t('407010598')"
                          :allow-filtering="false"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="PO_NO"
                          :allow-editing="false"
                          :caption="$t('407010587')"
                          :allow-filtering="false"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_CODE"
                          :allow-editing="false"
                          :caption="$t('407010551')"
                          :allow-filtering="true"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_NAME"
                          :allow-editing="false"
                          :caption="$t('407010552')"
                          :allow-filtering="true"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ORD_QTY"
                          :allow-editing="false"
                          :caption="$t('407010574')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="TOTAL_INCOME_QTY"
                          :allow-editing="false"
                          :caption="$t('407010547')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="LINE_NAME"
                          :allow-editing="false"
                          :caption="$t('407010553')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="LOT_NO"
                          :allow-editing="false"
                          :caption="$t('407010555')"
                          :allow-filtering="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="GRADE"
                          :allow-editing="false"
                          :caption="$t('407010545')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>
                        <DxColumn
                          data-field="UOM"
                          :allow-editing="false"
                          :caption="$t('407010592')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="GOOD_QTY"
                          :allow-editing="false"
                          :caption="$t('407010543')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="NG_QTY"
                          :allow-editing="false"
                          :caption="$t('407010571')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="TOTAL_QTY"
                          :allow-editing="true"
                          :caption="$t('407010591')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="REWORK_QTY"
                          :allow-editing="true"
                          :caption="$t('407010584')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="SCRAP_QTY"
                          :allow-editing="true"
                          :caption="$t('407010585')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="GOOD_WH_NAME"
                          :allow-editing="true"
                          :caption="$t('407010544')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="NG_WH_NAME"
                          :allow-editing="true"
                          :caption="$t('407010572')"
                          :allow-filtering="false"
                        ></DxColumn>

                        <DxColumn
                          data-field="WEIGHT_WT"
                          :allow-editing="true"
                          :caption="$t('machine-worker time')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>

                        <DxColumn
                          data-field="WEIGHT_WT_ST"
                          :allow-editing="true"
                          :caption="$t('machine-worker time(std)')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>

                        <DxColumn
                          data-field="OPER_TIME"
                          :allow-editing="true"
                          :caption="$t('407010556')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>

                        <DxColumn
                          data-field="OPER_TIME_ST"
                          :allow-editing="true"
                          :caption="$t('407010557')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>

                        <DxColumn
                          data-field="WT"
                          :allow-editing="true"
                          :caption="$t('407010599')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>

                        <DxColumn
                          data-field="TOTAL"
                          :allow-editing="false"
                          :visible="false"
                          :caption="$t('total ')"
                          :allow-filtering="false"
                          :group-index="0"
                        ></DxColumn>

                        <DxSummary>
                          <DxGroupItem
                            column="ORD_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="TOTAL_INCOME_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="GOOD_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="NG_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="TOTAL_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="REWORK_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="SCRAP_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="WEIGHT_WT_ST"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber3"
                          />
                          <DxGroupItem
                            column="OPER_TIME_ST"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber3"
                          />
                          <DxGroupItem
                            column="WEIGHT_WT"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber3"
                          />
                          <DxGroupItem
                            column="WT"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber3"
                          />
                          <DxGroupItem
                            column="OPER_TIME"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber3"
                          />
                        </DxSummary>

                        <DxColumnChooser :enabled="true" mode="select" />
                        <DxFilterRow :visible="true" />
                        <DxExport
                          :enabled="true"
                          :allow-export-selected-data="true"
                        />
                        <DxSelection mode="single" />
                        <DxPaging :enabled="false" />
                        <DxEditing
                          mode="cell"
                          start-edit-action="dblClick"
                          :allow-updating="false"
                        />
                      </DxDataGrid>
                    </v-card>
                  </v-col>
                </v-row>

                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DxDataGrid
                        column-resizing-mode="widget"
                        :allow-column-resizing="true"
                        :data-source="dataList_tab1_dt"
                        :height="heightPW_Detail"
                        :row-alternation-enabled="true"
                        :show-borders="true"
                        :show-row-lines="true"
                        :no-data-text="$t('no_data', 'common')"
                        ref="grdPW_Detail"
                        :column-auto-width="true"
                        dateSerializationFormat="yyyyMMdd"
                        @cellPrepared="OncellPrepared_grid_detail_tab1"
                        @rowPrepared="rowPreparedD_tab1"
                      >
                        <DxColumn
                          data-field="WP_NAME"
                          :allow-editing="false"
                          :caption="$t('407010598')"
                          :allow-filtering="false"
                          :fixed="true"
                        ></DxColumn>

                        <DxColumn
                          data-field="WH_NAME"
                          :allow-editing="false"
                          :allow-hiding="true"
                          :caption="$t('407010596')"
                          :allow-filtering="false"
                          :visible="false"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_CODE"
                          :allow-editing="false"
                          :caption="$t('407010551')"
                          :allow-filtering="true"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_NAME"
                          :allow-editing="false"
                          :caption="$t('407010552')"
                          :allow-filtering="true"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="UOM"
                          :allow-editing="false"
                          :caption="$t('407010592')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="TOTAL_PROD_QTY"
                          :allow-editing="false"
                          :caption="$t('407010590')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="PROD_QTY"
                          :allow-editing="false"
                          :caption="$t('407010581')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>

                        <DxColumn
                          data-field="NG_QTY"
                          :allow-editing="false"
                          :caption="$t('ng qty')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="DEFECT_QTY"
                          :allow-editing="false"
                          :caption="$t('defect_qty')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="TOTAL"
                          :allow-editing="false"
                          :visible="false"
                          :caption="$t('total ')"
                          :allow-filtering="false"
                          :group-index="0"
                        ></DxColumn>
                        <DxColumn
                          data-field="END_QTY"
                          :allow-editing="false"
                          :caption="$t('end_qty')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
						 <DxColumn
                          data-field="PRODUCT_WH_YN"
                          :allow-editing="false"
                          :caption="$t('product_wh_yn')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxSummary>
                          <DxGroupItem
                            column="TOTAL_PROD_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="PROD_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="NG_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="DEFECT_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber2"
                          />
                          <DxGroupItem
                            column="END_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber3"
                          />
                        </DxSummary>
                        <DxFilterRow :visible="true" />
                        <DxColumnChooser :enabled="true" mode="select" />
                        <DxExport
                          :enabled="true"
                          :allow-export-selected-data="true"
                        />
                        <DxPaging :enabled="false" />
                        <DxSelection mode="single" />
                        <DxEditing
                          mode="cell"
                          start-edit-action="dblClick"
                          :allow-updating="false"
                        />
                      </DxDataGrid>
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="1">
                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DxDataGrid
                        column-resizing-mode="widget"
                        :allow-column-resizing="true"
                        :data-source="dataList_tab2_dt"                       
                        :row-alternation-enabled="true"
                        :show-borders="true"
                        :show-row-lines="true"
                        :no-data-text="$t('no_data', 'common')"
                        ref="grdDetail_tab2"
                        :column-auto-width="true"
                        dateSerializationFormat="yyyyMMdd"
                        @rowPrepared="OnRowPrepared_grid_tab2"
                        @cellPrepared="OncellPrepared_tab2"
                      >
                        <DxColumn
                          data-field="WP_NAME"
                          :allow-editing="false"
                          :caption="$t('407010598')"
                          :allow-filtering="false"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="WH_NAME"
                          :allow-editing="false"
                          :caption="$t('407010596')"
                          :allow-filtering="false"
                          :visible="false"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_CODE"
                          :allow-editing="false"
                          :caption="$t('407010551')"
                          :allow-filtering="true"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_NAME"
                          :allow-editing="false"
                          :caption="$t('407010552')"
                          :allow-filtering="true"
                          :fixed="true"
                        ></DxColumn>
                        <DxColumn
                          data-field="UOM"
                          :allow-editing="false"
                          :caption="$t('407010565')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="BEGIN_QTY"
                          :allow-editing="false"
                          :caption="$t('407010561')"
                          data-type="number"
                          :allow-filtering="false"
                          :format="gdpFormatNumber"
                        ></DxColumn>
						<DxColumn
                          data-field="MELT_IN_QTY"
                          :allow-editing="false"
                          :caption="$t('407010562')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber"
                        ></DxColumn>
                        <DxColumn
                          data-field="IN_QTY"
                          :allow-editing="false"
                          :caption="$t('407010564')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber"
                        ></DxColumn>
                        <DxColumn
                          data-field="ST_MAT_CONS_QTY"
                          :allow-editing="false"
                          :caption="$t('407010588')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber"
                        ></DxColumn>
                        <DxColumn
                          data-field="GAP_QTY"
                          :allow-editing="false"
                          :caption="$t('407010542')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber"
                        ></DxColumn>
                        <DxColumn
                          data-field="OUT_QTY"
                          :allow-editing="false"
                          :caption="$t('407010594')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber"
                        ></DxColumn>
                        <DxColumn
                          data-field="END_QTY"
                          :allow-editing="false"
                          :caption="$t('407010563')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber"
                        ></DxColumn>
                        <DxColumn
                          data-field="WH_NAME_OUT"
                          :allow-editing="false"
                          :caption="$t('407010575')"
                          :allow-filtering="false"
                        ></DxColumn>
                        

                        <DxColumn
                          data-field="TOTAL"
                          :allow-editing="false"
                          :caption="$t('total')"
                          :allow-filtering="false"
                          :group-index="0"
                          :allowHiding="false"
                          :showInColumnChooser="false"
                        ></DxColumn>

                        <DxSummary>
                          <DxGroupItem
                            column="BEGIN_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                          <DxGroupItem
                            column="IN_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                          <DxGroupItem
                            column="MELT_IN_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                          <DxGroupItem
                            column="ST_MAT_CONS_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                          <DxGroupItem
                            column="GAP_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                          <DxGroupItem
                            column="OUT_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                          <DxGroupItem
                            column="END_QTY"
                            summary-type="sum"
                            :align-by-column="true"
                            display-format="{0}"
                            :value-format="gdpFormatNumber"
                          />
                        </DxSummary>
                        <DxExport
                          :enabled="true"
                          :allow-export-selected-data="true"
                        />
                        <DxFilterRow :visible="true" />
                        <DxColumnChooser :enabled="true" mode="select" />
                        <DxSelection mode="single" />
                        <DxPaging :enabled="false" />
                        <DxEditing
                          mode="cell"
                          start-edit-action="dblClick"
                          :allow-updating="false"
                        />
                      </DxDataGrid>
                      <DataGridView
                  ref="grdTab2_2"
                  :max_height="heigthgrdTab2_2"
                  :header="[
                    {
                      dataField: 'WH_NAME',
                      caption: this.$t('wh_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_CODE',
                      caption: this.$t('item_code'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_NAME',
                      caption: this.$t('item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_UOM',
                      caption: this.$t('mat_uom'),
                      allowEditing: false
                    },
                    {
                      dataField: 'BEGIN_QTY',
                      caption: this.$t('begin_qty'),
                      allowEditing: false
                    },
                    {
                      dataField: 'LINE_IN_QTY',
                      caption: this.$t('line_in_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'ST_MAT_CONS_QTY',
                      caption: this.$t('st_mat_cons_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'GAP_QTY',
                      caption: this.$t('gap_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'LINE_OUT_QTY',
                      caption: this.$t('line_out_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'END_QTY',
                      caption: this.$t('end_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    }
                  ]" 
                  sel_procedure="LG_SEL_4070010_GRID_TAB2_P"
                  select_mode="MultipleHideBox"
                  :auto_load="false"
                  :filter_paras="[
                    this.dataMaster.PK,
                    this.dataMaster.TLG_PB_WORK_PROCESS_PK
                  ]"
                  @is_process="isProcessing = $event"
                />
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="2">
                <v-row
                  align="center"
                  justify="space-between"
                  no-gutters
                  class="pt-1"
                >
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('product')"
                      v-model="modelSearchTab.P_ITEM_PRO_T3"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('material')"
                      v-model="modelSearchTab.P_ITEM_MAT_T3"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('group_mat')"
                      v-model="modelSearchTab.P_GROUP_ITEM_T3"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('wi_no')"
                      v-model="modelSearchTab.P_WI_NO_T3"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      @click="onSearchData"
                      :disabled="isProcessing"
                      :loading="isProcessing"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DataGridView
                        ref="grdDetail_tab3"
                        :max_height="heightGrid_tab3"
                        :header="[
                          {
                            dataField: 'WP_NAME',
                            caption: this.$t('work_process'),
                            allowEditing: false
                          },
                          {
                            dataField: 'ITEM_CODE',
                            caption: this.$t('prod_item'),
                            allowEditing: false
                          },
                          {
                            dataField: 'ITEM_NAME',
                            caption: this.$t('prod_item_name'),
                            allowEditing: false
                          },
                          {
                            dataField: 'PRO_QTY',
                            caption: this.$t('production_qty'),
                            allowEditing: false,
                            formatFloat: 2
                          },
                          {
                            dataField: 'DEFECT_QTY',
                            caption: this.$t('defect_qty'),
                            allowEditing: false,
                            formatFloat: 2
                          },
                          {
                            dataField: 'MAT_ITEM_CODE',
                            caption: this.$t('input_item_code'),
                            allowEditing: false
                          },
                          {
                            dataField: 'MAT_ITEM_NAME',
                            caption: this.$t('input_item_name'),
                            allowEditing: false
                          },
                          {
                            dataField: 'MAT_UOM',
                            caption: this.$t('uom'),
                            allowEditing: false
                          },
                          {
                            dataField: 'NEED_QTY',
                            caption: this.$t('need_qty'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'MAT_CONS_QTY',
                            caption: this.$t('cons_qty'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'ST_CONS_QTY',
                            caption: this.$t('st_cons_qty'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'USED_QTY',
                            caption: this.$t('used_qty_1'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'GAP_QTY',
                            caption: this.$t('gap_qty'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'MELT_QTY',
                            caption: this.$t('melt_qty_2'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'LOSS_QTY',
                            caption: this.$t('defect_loss_qty_3'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'ACT_MAT_USE_QTY',
                            caption: this.$t('used_qty_final_1_2_3'),
                            allowEditing: false,
                            formatFloat: 5
                          },
                          {
                            dataField: 'WH_NAME',
                            caption: this.$t('wh_out'),
                            allowEditing: false
                          }
                        ]"
                        sel_procedure="LG_SEL_4070010_GRID_TAB3"
                        select_mode="MultipleHideBox"
                        :auto_load="false"
                        :filter_paras="[
                          this.dataMaster.PK,
                          this.modelSearchTab.P_ITEM_PRO_T3,
                          this.modelSearchTab.P_ITEM_MAT_T3,
                          this.modelSearchTab.P_TLG_PB_PROCESS_PK,
                          this.modelSearchTab.P_GROUP_ITEM_T3,
                          this.modelSearchTab.P_WI_NO_T3,
                          this.dataMaster.TLG_PB_WORK_PROCESS_PK
                        ]"
                        @is_process="isProcessing = $event"
                      />                   
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="3">
                <v-row
                  align="center"
                  justify="space-between"
                  no-gutters
                  class="pt-1"
                >
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('product')"
                      v-model="modelSearchTab.P_ITEM_PRO_T4"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('material')"
                      v-model="modelSearchTab.P_ITEM_MAT_T4"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('group_mat')"
                      v-model="modelSearchTab.P_GROUP_ITEM_T4"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('wi_no')"
                      v-model="modelSearchTab.P_WI_NO_T4"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      @click="onSearchData"
                      :disabled="isProcessing"
                      :loading="isProcessing"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <DataGridView
                  ref="grdTab3"
                  :max_height="heigthTab3"
                  :header="[
                    {
                      dataField: 'WP_NAME',
                      caption: this.$t('work_process'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_CODE',
                      caption: this.$t('prod_item'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_NAME',
                      caption: this.$t('prod_item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'PRO_BEGIN_QTY',
                      caption: this.$t('begin_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'PRO_END_QTY',
                      caption: this.$t('end_qty'),
                      allowEditing: false,
                      formatFloat: 2
                    },
                    {
                      dataField: 'PRO_QTY',
                      caption: this.$t('production_qty'),
                      allowEditing: false,
                      formatFloat: 2
                    },
                    {
                      dataField: 'MAT_ITEM_CODE',
                      caption: this.$t('input_item_code'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_ITEM_NAME',
                      caption: this.$t('input_item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_CONS_QTY',
                      caption: this.$t('cons_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'ST_CONS_QTY',
                      caption: this.$t('st_cons_qty'),
                      allowEditing: false,
                      formatFloat: 5,
					  summaryType:'sum'
                    },
                    {
                      dataField: 'BEGIN_QTY',
                      caption: this.$t('begin_mat_qty'),
                      allowEditing: false,
                      formatFloat: 5,
					  summaryType:'sum'
                    },
                    {
                      dataField: 'USED_QTY',
                      caption: this.$t('out_mat_qty'),
                      allowEditing: false,
                      formatFloat: 5,
					  summaryType:'sum'
                    },
                    {
                      dataField: 'END_QTY',
                      caption: this.$t('end_mat_qty'),
                      allowEditing: false,
                      formatFloat: 5,
					  summaryType:'sum'
                    },
                    {
                      dataField: 'NET_WEIGHT_QTY',
                      caption: this.$t('net_weight_qty'),
                      allowEditing: false,
                      formatFloat: 5,
					  summaryType:'sum'
                    },
                    {
                      dataField: 'LOSS_RATE',
                      caption: this.$t('loss_rate'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'PRO_CODE',
                      caption: this.$t('product_code'),
                      allowEditing: false 
                    },
                    {
                      dataField: 'MAT_IN_QTY',
                      caption: this.$t('mat_used_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    }
                  ]"
                  sel_procedure="LG_SEL_4070010_END_PRO"
                  select_mode="MultipleHideBox"
                  :auto_load="false"
                  :filter_paras="[
                    this.dataMaster.PK,
                    this.modelSearchTab.P_ITEM_PRO_T4,
                    this.modelSearchTab.P_ITEM_MAT_T4,
                    this.dataMaster.TLG_PB_PROCESS_PK,
                    this.dataMaster.P_GROUP_ITEM_T4,
                    this.dataMaster.P_WI_NO_T4,
                    this.dataMaster.TLG_PB_WORK_PROCESS_PK
                  ]"
                  @is_process="isProcessing = $event"
                />
              </v-tab-item>
              <v-tab-item key="4">
                <v-row
                  align="center"
                  justify="space-between"
                  no-gutters
                  class="pt-1"
                >
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('product')"
                      v-model="modelSearchTab.P_ITEM_7"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('raw material')"
                      v-model="modelSearchTab.P_MAT_ITEM_7"
                      @keypress.enter="onSearchData"
                      class="pr-1"
                    />
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      @click="onSearchData"
                      :disabled="isProcessing"
                      :loading="isProcessing"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <DataGridView
                  ref="grdTab4"
                  :max_height="heigthTab4"
                  :header="[
                    {
                      dataField: 'CODE_NM',
                      caption: this.$t('code_nm'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_CODE',
                      caption: this.$t('item_code'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_NAME',
                      caption: this.$t('item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'WH_ID',
                      caption: this.$t('wh_id'),
                      allowEditing: false
                    },
                    {
                      dataField: 'WH_NAME',
                      caption: this.$t('wh_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'BEGIN_STOCK_QTY',
                      caption: this.$t('begin_stock_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'IN_STOCK_QTY',
                      caption: this.$t('in_stock_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'OUT_STOCK_QTY',
                      caption: this.$t('out_stock_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'END_STOCK_QTY',
                      caption: this.$t('end_stock_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'MAT_ITEM_CODE',
                      caption: this.$t('mat_item_code'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_ITEM_NAME',
                      caption: this.$t('mat_item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_UOM',
                      caption: this.$t('mat_uom'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_WH_NAME',
                      caption: this.$t('mat_wh_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'BEGIN_RAW_QTY',
                      caption: this.$t('begin_raw_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'IN_RAW_QTY',
                      caption: this.$t('in_raw_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'OUT_RAW_QTY',
                      caption: this.$t('out_raw_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'END_RAW_QTY',
                      caption: this.$t('end_raw_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'AR_STOCK_QTY',
                      caption: this.$t('ar_stock_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'AR_RAW_QTY',
                      caption: this.$t('ar_raw_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'NEED_QTY',
                      caption: this.$t('need_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'MAT_CONS_QTY',
                      caption: this.$t('mat_cons_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'END_RAW_NEED_QTY',
                      caption: this.$t('end_raw_need_qty'),
                      allowEditing: false,
                      formatFloat: 5
                    },
                    {
                      dataField: 'LOSS_RATE',
                      caption: this.$t('loss_rate'),
                      allowEditing: false,
                      formatFloat: 5
                    }
                  ]" 
                  sel_procedure="LG_SEL_4070010_STOCK_MAT"
                  select_mode="MultipleHideBox"
                  :auto_load="false"
                  :filter_paras="[
                    this.dataMaster.PK,
                    this.modelSearchTab.P_ITEM_7,
                    this.modelSearchTab.P_MAT_ITEM_7
                  ]"
                  @is_process="isProcessing = $event"
                />
              </v-tab-item>
              <v-tab-item key="5">
                <v-row no-gutters class="pb-2">
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                     <DataGridView
                  ref="grdTab5_grid1"
                  :max_height="heightPW_Master"
                  :header="[
                    {
                      dataField: 'WP_NAME',
                      caption: this.$t('wp_name'),
                      allowEditing: false,
                      allowMerge: true
                    },
                    {
                      dataField: 'PARTNER_NAME',
                      caption: this.$t('partner_name'),
                      allowEditing: false,
                      allowMerge: true
                    },
                    {
                      dataField: 'ITEM_CODE',
                      caption: this.$t('item_code'),
                      allowEditing: false,
                      allowMerge: true
                    },
                    {
                      dataField: 'ITEM_NAME',
                      caption: this.$t('item_name'),
                      allowEditing: false,
                      allowMerge: true
                    },
                    {
                      dataField: 'PRO_QTY',
                      caption: this.$t('pro_qty'),
                      allowEditing: false
                      ,formatFloat: 5,
                      allowMerge: true
                    },
                    {
                      dataField: 'GD_QTY',
                      caption: this.$t('gd_qty'),
                      allowEditing: false
                      ,formatFloat: 5,
                      allowMerge: true
                    },
                    {
                      dataField: 'MAT_ITEM_CODE',
                      caption: this.$t('mat_item_code'),
                      allowEditing: false 
                    },
                    {
                      dataField: 'MAT_ITEM_NAME',
                      caption: this.$t('mat_item_name'),
                      allowEditing: false                     
                    },
                    {
                      dataField: 'MAT_UOM',
                      caption: this.$t('mat_uom'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_CONS_QTY',
                      caption: this.$t('mat_cons_qty'),
                      allowEditing: false
                       ,formatFloat: 5
                    },
                    {
                      dataField: 'ST_CONS_QTY',
                      caption: this.$t('st_cons_qty'),
                      allowEditing: false
                       ,formatFloat: 5
                    },
                    {
                      dataField: 'GAP_QTY',
                      caption: this.$t('gap_qty'),
                      allowEditing: false
                       ,formatFloat: 5
                    },
                    {
                      dataField: 'PRO_QTY_RAW',
                      caption: this.$t('pro_qty_raw'),
                      allowEditing: false
                       ,formatFloat: 5
                    },
                    {
                      dataField: 'GD_QTY_RAW',
                      caption: this.$t('gd_qty_raw'),
                      allowEditing: false                      
                    },
                    {
                      dataField: 'LOC',
                      caption: this.$t('loc'),
                      allowEditing: false                      
                    }                                                                                                                                                                                                                                                                                                                                                                                                         
                  
                  ]" 
                  sel_procedure="LG_SEL_4070010_GRID_TAB5_B"
                  select_mode="MultipleHideBox"
                  :auto_load="false"
                  :filter_paras="[
                    this.dataMaster.PK                 
                  ]"
                  @is_process="isProcessing = $event"
                />
                      <!-- <DxDataGrid
                        column-resizing-mode="widget"
                        :allow-column-resizing="true"
                        :data-source="dataList_tab4_master_2"
                        :height="heightPW_Master"
                        :row-alternation-enabled="true"
                        :show-borders="true"
                        :show-row-lines="true"
                        :no-data-text="$t('no_data', 'common')"
                        ref="grdMaster_tab4"
                        :column-auto-width="true"
                        dateSerializationFormat="yyyyMMdd"
                        @rowPrepared="rowPreparedM_tab4"
                      >
                        <DxColumn
                          data-field="CODE"
                          :allow-editing="false"
                          :caption="$t('407010533')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM"
                          :allow-editing="false"
                          :caption="$t('407010550')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="FORMULA"
                          :allow-editing="false"
                          :caption="$t('407010541')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="UOM"
                          :allow-editing="false"
                          :caption="$t('407010592')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          v-for="(k, index) in dataList_tab4_master_1"
                          :key="index"
                          :data-field="index"
                          :allow-editing="false"
                          :caption="k"
                          :allow-filtering="false"
                          data-type="number"
                        ></DxColumn>

                        <DxColumnChooser :enabled="true" mode="select" />

                        <DxExport
                          :enabled="true"
                          :allow-export-selected-data="true"
                        />
                        <DxSelection mode="single" />
                        <DxPaging :enabled="false" />
                        <DxEditing
                          mode="cell"
                          start-edit-action="dblClick"
                          :allow-updating="false"
                        />
                      </DxDataGrid> -->
                    </v-card>
                  </v-col>
                </v-row>

                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <!-- <DxDataGrid
                        column-resizing-mode="widget"
                        :allow-column-resizing="true"
                        :data-source="dataList_tab4_dt"
                        :height="heightPW_Detail"
                        :row-alternation-enabled="true"
                        :show-borders="true"
                        :show-row-lines="true"
                        :no-data-text="$t('no_data', 'common')"
                        ref="grd_Detail_tab4"
                        :column-auto-width="true"
                        dateSerializationFormat="yyyyMMdd"
                        @cellPrepared="OncellPrepared_grid_tab4"
                        @rowPrepared="rowPreparedD_tab4"
                      >
                        <DxColumn
                          data-field="WP_NAME"
                          :allow-editing="false"
                          :caption="$t('407010598')"
                          :allow-filtering="false"
                        ></DxColumn>

                        <DxColumn
                          data-field="ITEM_CODE"
                          :allow-editing="false"
                          :caption="$t('407010551')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="ITEM_NAME"
                          :allow-editing="false"
                          :caption="$t('407010552')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="PRO_QTY"
                          :allow-editing="false"
                          :caption="$t('407010582')"
                          :allow-filtering="false"
                        ></DxColumn>
                        <DxColumn
                          data-field="DEFECT_QTY"
                          :allow-editing="false"
                          :caption="$t('407010538')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="RATIO"
                          :allow-editing="false"
                          :caption="$t('407010583')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>

                        <DxColumn
                          data-field="CONS_QTY"
                          :allow-editing="false"
                          :caption="$t('407010536')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>
                        <DxColumn
                          data-field="NET_WEIGHT"
                          :allow-editing="false"
                          :caption="$t('407010570')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber2"
                        ></DxColumn>

                        <DxColumn
                          data-field="YIELD"
                          :allow-editing="false"
                          :caption="$t('407010554 ')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>
                        <DxColumn
                          data-field="BY_PRODUCT_QTY"
                          :allow-editing="false"
                          :caption="$t('407010530')"
                          :allow-filtering="false"
                          data-type="number"
                          :format="gdpFormatNumber3"
                        ></DxColumn>
                        <DxColumn
                          data-field="LOSS_QTY"
                          :allow-editing="false"
                          :caption="$t('407010569')"
                          :allow-filtering="false"
                          :format="gdpFormatNumber3"
                        ></DxColumn>

                        <DxColumnChooser :enabled="true" mode="select" />
                        <DxExport
                          :enabled="true"
                          :allow-export-selected-data="true"
                        />
                        <DxPaging :enabled="false" />
                        <DxSelection mode="single" />
                        <DxEditing
                          mode="cell"
                          start-edit-action="dblClick"
                          :allow-updating="false"
                        />
                      </DxDataGrid> -->
                      <DataGridView
                  ref="grdTab5_grid2"
                  :max_height="heightPW_Detail"
                  :header="[
                    {
                      dataField: 'ITEM_CODE',
                      caption: this.$t('item_code'),
                      allowEditing: false
                    },
                    {
                      dataField: 'ITEM_NAME',
                      caption: this.$t('item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'WH_ID',
                      caption: this.$t('wh_id'),
                      allowEditing: false
                    },
                    {
                      dataField: 'WH_NAME',
                      caption: this.$t('wh_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'BEGIN_STOCK_QTY',
                      caption: this.$t('begin_stock_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'IN_STOCK_QTY',
                      caption: this.$t('in_stock_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'OUT_STOCK_QTY',
                      caption: this.$t('out_stock_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'END_STOCK_QTY',
                      caption: this.$t('end_stock_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'MAT_ITEM_CODE',
                      caption: this.$t('mat_item_code'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_ITEM_NAME',
                      caption: this.$t('mat_item_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_UOM',
                      caption: this.$t('mat_uom'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_WH_ID',
                      caption: this.$t('mat_wh_id'),
                      allowEditing: false
                    },
                    {
                      dataField: 'MAT_WH_NAME',
                      caption: this.$t('mat_wh_name'),
                      allowEditing: false
                    },
                    {
                      dataField: 'BEGIN_RAW_QTY',
                      caption: this.$t('begin_raw_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'IN_RAW_QTY',
                      caption: this.$t('in_raw_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'OUT_RAW_QTY',
                      caption: this.$t('out_raw_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'END_RAW_QTY',
                      caption: this.$t('end_raw_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'AR_STOCK_QTY',
                      caption: this.$t('ar_stock_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'AR_RAW_QTY',
                      caption: this.$t('ar_raw_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'MAT_CONS_QTY',
                      caption: this.$t('mat_cons_qty'),
                      allowEditing: false
                      ,formatFloat: 5
                    },
                    {
                      dataField: 'LOC_NAME',
                      caption: this.$t('loc_name'),
                      allowEditing: false
                    }                                                                                                                                                                                                                                                                                                                                                                                                                
                  
                  ]" 
                  sel_procedure="LG_SEL_4070010_GRID_TAB5_S"
                  select_mode="MultipleHideBox"
                  :auto_load="false"
                  :filter_paras="[
                    this.dataMaster.PK                 
                  ]"
                  @is_process="isProcessing = $event"
                />
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
            </v-tabs>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import DxDataGrid, {
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxSummary,
  DxTotalItem,
  DxColumn,
  DxSelection,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxGroupItem,
  DxGrouping,
  DxGroupPanel,
  DxValueFormat,
  DxScrolling,
  DxExport,
  DxFormat
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import DataGridView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    DxDataGrid,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling,
    DxExport,
    exportDataGrid,
    DxFormat,
    DataGridView
  },

  data: () => ({
    lstCompany_p: "",
    itemCompany_P: [],
    lstFactoryP: "",
    itemFactoryP: [],
    lstProcess_P: "",
    itemProcess_P: [],
    lstCompanyS: "",
    itemCompanyS: [],
    lstProcess_s: "",
    itemProcess_s: [],
    itemProcess_P2: [],
    dataList_tab1_master: [],
    dataList_tab1_dt: [],
    lstWorkProcess: "",
    itemWorkProcess: [],
    dataListLeft: [],
    chkUser: "",
    txtNO_S: "",
    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    txtFromDate_S: "",
    txtToDate_S: "",
    txtLOT_NO_tab1: "",
    txtItem_tab1: "",
    dataList_tab3_dt: [],

    dataMaster: {
      PK: "",
      STATUS_NM: "",
      SLIP_NO: "",
      CLOSE_DT: "",
      PROCESS_NAME: "",
      TLG_PB_PROCESS_PK: "",
      CHARGER_NAME: "",
      TLG_PB_WORK_PROCESS_PK: "",
      ERROR_YN: "",
      TLG_PR_FACTORY_PK: "",
      TCO_COMPANY_PK: "",
      CLOSING_DATE: ""
    },
    dataList_tab2_dt: [],
    dialog: false,
    txtProduct_melt: "",
    txtMat_melt: "",
    dataList_melt_info: [],
    gdpFormatNumber: {
      type: "###,###,###.####",
      precision: 1
    },
    gdpFormatNumber2: {
      type: "###,###,###",
      precision: 1
    },
    gdpFormatNumber3: {
      type: "###,###,###.00",
      precision: 1
    },
    txtFromDate_P: "",
    txtToDate_P: "",
    dataList_tab4_master_1: {},
    dataList_tab4_master_2: [],
    dataList_tab4_dt: [],
    idTab: "0",
    modelSearchTab: {
      P_ITEM_PRO_T4: "",
      P_ITEM_MAT_T4: "",
      P_GROUP_ITEM_T4: "",
      P_WI_NO_T4: "",
      P_ITEM_7: "",
      P_MAT_ITEM_7: "",
      P_ITEM_PRO_T3: "",
      P_ITEM_MAT_T3: "",
      P_GROUP_ITEM_T3: "",
      P_WI_NO_T3: ""
    }
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    searchTypeList() {
      return [
        { text: this.$t("obj_id"), value: "OBJ_ID" },
        { text: this.$t("obj_name"), value: "OBJ_NAME" }
      ];
    },

    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.53;
          break;
        case "xl":
          return this.windowHeight * 0.63;
          break;
        default:
          return this.windowHeight * 0.53;
      }
    },
    heightPW_Master() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.25;
          break;
        case "xl":
          return this.windowHeight * 0.34;
          break;
        default:
          return this.windowHeight * 0.34;
      }
    },
    heightPW_Detail() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.38;
          break;
        case "xl":
          return this.windowHeight * 0.37;
          break;
        default:
          return this.windowHeight * 0.38;
      }
    },
    heightGrid_tab3() {
      return this.windowHeight - 300;
      // switch (this.$vuetify.breakpoint.name) {
      //   case "lg":
      //     return this.windowHeight * 0.65;
      //     break;
      //   case "xl":
      //     return this.windowHeight * 0.72;
      //     break;
      //   default:
      //     return this.windowHeight * 0.64;
      // }
    },

    heigthTab3() {
      return this.windowHeight - 300;
    },
    heigthTab4() {
      return this.windowHeight - 300;
    },
    heigthgrdTab2_2()
    {
      return this.windowHeight - 450;
    }
  },
  mounted() {
    this.InnitList();
  },

  created() {},
  watch: {
    idTab(val) {
      setTimeout(() => {
        this.onSearchData();
      }, 200);
    },
    lstCompany_p(val) {
      this.getFactory(val);
      this.getCloseDate();
    },

    lstFactoryP(val) {
      this.getProcess(val);
    },

    lstCompanyS(val) {
      this.getProcess_by_company(val);
    },

    async "dataMaster.TLG_PB_PROCESS_PK"(val) {
      this.getWork_process(val);
    },

    async "dataMaster.TLG_PB_WORK_PROCESS_PK"(val) {
      this.onSearchCallTab(this.dataMaster.PK);
    }
  },

  methods: {
    async InnitList() {
      const promises = [
        this.getCompany(),
        this.getFactory(this.user.TCO_COMPANY_PK),
        this.getCloseDate()
      ];
      await Promise.all(promises);
      this.lstCompany_p =
        this.user.TCO_COMPANY_PK === "null"
          ? this.user.TCO_COMPANY_PK
          : this.itemCompany_P[0].PK;
      this.lstCompanyS =
        this.user.TCO_COMPANY_PK === "null"
          ? this.user.TCO_COMPANY_PK
          : this.itemCompanyS[0].PK;
    },

    async getCompany() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_4070010_COMPANY",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemCompanyS = result;
        this.itemCompany_P = result;
      } else {
        this.itemCompanyS = [];
        this.itemCompany_P = [];
      }
    },

    async getFactory(company_pk) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_4070010_FACTORY",
        para: [company_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemFactoryP = result;
        if (this.itemFactoryP.length != 0) {
          this.lstFactoryP = this.itemFactoryP[0].PK;
        }
      } else {
        this.itemFactoryP = [];
      }
    },

    async getProcess(factory_pk) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_4070010_PROCESS",
        para: [factory_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemProcess_P = result;
        if (this.itemProcess_P.length != 0) {
          this.lstProcess_P = this.itemProcess_P[0].PK;
        }
      } else {
        this.itemProcess_P = [];
      }
    },

    async getProcess_by_company(company_pk) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_4070010_PROCESS_BY_COMP",
        para: [company_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemProcess_s = result;
        this.itemProcess_P2 = result;
        if (this.itemProcess_P2.length != 0) {
          this.dataMaster.TLG_PB_PROCESS_PK = this.itemProcess_P2[0].PK;
        }
      } else {
        this.itemProcess_s = [];
        this.itemProcess_P2 = [];
      }
    },

    async getWork_process(process_pk) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_4070010_WORK_PROCESS",
        para: [process_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemWorkProcess = result;
        this.itemWorkProcess.unshift({
          PK: "",
          WP_NAME: this.$t("select_all", "common")
        });
      } else {
        this.itemWorkProcess = [];
      }
    },

    async onLoad() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4070010",
        para: [
          this.txtFromDate_P,
          this.txtToDate_P,
          this.lstProcess_P,
          this.lstFactoryP,
          this.lstCompany_p,
          "A"
        ]
      };
      const result = await this._dsoCall(dso, "process", false);

      //if (result[0] != 0) {
      if (result) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.txtFromDate_S = this.txtFromDate_P;
        this.txtToDate_S = this.txtToDate_P;
        this.lstCompanyS = this.lstCompany_p;
        this.lstProcess_s = this.lstProcess_P;
        this.getDataGridLeft();
        return;
      }
    },

    async onConfirmALL() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4070010_CONFIRM_YN_ALL",
        para: [
          "A",
          this.txtFromDate_P,
          this.txtToDate_P,
          this.lstProcess_P,
          this.lstFactoryP,
          this.lstCompany_p
        ]
      };
      const result = await this._dsoCall(dso, "process", false);

      //if (result[0] != 0) {
      if (result) {
        this.showNotification("success", this.$t("success"), "", 10000);
        return;
      }
    },

    async onUnConfirmALL() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4070010_CONFIRM_YN_ALL",
        para: [
          "B",
          this.txtFromDate_P,
          this.txtToDate_P,
          this.lstProcess_P,
          this.lstFactoryP,
          this.lstCompany_p
        ]
      };
      const result = await this._dsoCall(dso, "process", false);

      //if (result[0] != 0) {
      if (result) {
        this.showNotification("success", this.$t("success"), "", 10000);
        return;
      }
    },

    async onRelease() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4070010",
        para: [
          this.txtFromDate_P,
          this.txtToDate_P,
          this.lstProcess_P,
          this.lstFactoryP,
          this.lstCompany_p,
          "B"
        ]
      };
      const result = await this._dsoCall(dso, "process", false);

      //if (result[0] != 0) {
      if (result) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.txtFromDate_S = this.txtFromDate_P;
        this.txtToDate_S = this.txtToDate_P;
        this.lstCompanyS = this.lstCompany_p;
        this.lstProcess_s = this.lstProcess_P;
        this.getDataGridLeft();
        return;
      }
    },

    async onConfirmByPK() {
      if (this.dataMaster.PK == "") {
        return this.showNotification(
          "warning",
          this.$t("please select slip no ", "common"),
          ""
        );
        return;
      }
      this.dataMaster._rowstatus = "u";

      const dso = {
        type: "control",
        selpro: "LG_SEL_4070010_GRID_LEFT",
        updpro: "LG_PRO_4070010_CONFIRM_BY_PK",
        para1: ["", "", "", "", "", "", "N", this.dataMaster.PK],
        elname: ["PK"],
        data: this.dataMaster
      };

      let row = await this._dsoCall(dso, "update", false);
      if (row) {
        this.dataMaster = { ...row };
      }
    },

    async onUnConfirmByPK() {
      if (this.dataMaster.PK == "") {
        return this.showNotification(
          "warning",
          this.$t("please select slip no ", "common"),
          ""
        );
        return;
      }
      this.dataMaster._rowstatus = "u";

      const dso = {
        type: "control",
        selpro: "LG_SEL_4070010_GRID_LEFT",
        updpro: "LG_PRO_4070010_UNCONFIRM_BY_PK",
        para1: ["", "", "", "", "", "", "N", this.dataMaster.PK],
        elname: ["PK"],
        data: this.dataMaster
      };

      let row = await this._dsoCall(dso, "update", false);
      if (row) {
        this.dataMaster = { ...row };
      }
    },

    async getDataGridLeft() {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_GRID_LEFT",
        para: [
          this.txtFromDate_S,
          this.txtToDate_S,
          this.lstCompanyS,
          this.lstProcess_s,
          this.txtNO_S,
          this.user.PK,
          this.chkUser ? "Y" : "N",
          ""
        ]
      };
      this.dataListLeft = await this._dsoCall(dso, "select", false);
    },

    async getDataGridMaster_tab1(
      p_tlg_pr_daily_master_pk,
      p_wi_no,
      p_item,
      p_work_process_pk
    ) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_MASTER_TAB1",
        para: [p_tlg_pr_daily_master_pk, p_wi_no, p_item, p_work_process_pk]
      };
      this.dataList_tab1_master = await this._dsoCall(dso, "select", false);
    },

    async getDataDetail_tab1(
      p_tlg_pr_daily_master_pk,
      p_wi_no,
      p_item,
      p_work_process_pk
    ) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_DETAIL_TAB1",
        para: [p_tlg_pr_daily_master_pk, p_wi_no, p_item, p_work_process_pk]
      };
      this.dataList_tab1_dt = await this._dsoCall(dso, "select", false);
    },

    // async getDatagrid_tab3(p_tlg_pr_daily_master_pk, p_work_process_pk) {
    //   const dso = {
    //     type: "grid",
    //     selpro: "LG_SEL_4070010_GRID_TAB3",
    //     para: [p_tlg_pr_daily_master_pk, p_work_process_pk]
    //   };
    //   this.dataList_tab3_dt = await this._dsoCall(dso, "select", false);

    //   let old_group_mat = "";
    //   let color = ["#f0ffff", "#c6e2ff"];
    //   let step = 0;
    //   let color_row = color[step];
    //   this.dataList_tab3_dt.forEach(element => {
    //     element.COLOR = "";
    //     if (old_group_mat == "") {
    //       old_group_mat = element.GROUP_ITEM_PK;
    //     }
    //     if (element.GROUP_ITEM_PK !== null) {
    //       if (old_group_mat == element.GROUP_ITEM_PK) {
    //         element.COLOR = color_row;
    //       } else {
    //         step++;
    //         step = step == 1 ? step : 0;
    //         color_row = color[step];
    //         element.COLOR = color_row;
    //       }
    //     }

    //     old_group_mat = element.GROUP_ITEM_PK;
    //   });
    // },

    async getDatagrid_tab4(p_tlg_pr_daily_master_pk, p_work_process_pk) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_GRID_TAB4",
        para: [p_tlg_pr_daily_master_pk, p_work_process_pk]
      };
      let result = await this._dsoCall(dso, "select", false);
      this.dataList_tab4_master_2 = [];
      //this.dataList_tab4_master_1 = [];
      if (result.length > 0) {
        /*phan data trong grid */

        result.forEach(element => {
          if (element.CODE !== "CODE") {
            this.dataList_tab4_master_2.unshift(element);
          }
        });
        /*phan header trong grid */
        for (var prop in result[0]) {
          if (result[0][prop] !== null && result[0][prop] !== "_rowstatus") {
            if (
              prop != "CODE" &&
              prop != "ITEM" &&
              prop != "FORMULA" &&
              prop != "UOM"
            ) {
              this.dataList_tab4_master_1[prop] = result[0][prop];
            }
          }
        }
      }
    },

    async getDatagrid_2_tab4(p_tlg_pr_daily_master_pk, p_work_process_pk) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_GRID_2_TAB4",
        para: [p_tlg_pr_daily_master_pk, p_work_process_pk]
      };
      this.dataList_tab4_dt = await this._dsoCall(dso, "select", false);
    },

    async getDatagrid_tab2(p_tlg_pr_daily_master_pk, p_work_process_pk) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_GRID_TAB2",
        para: [p_tlg_pr_daily_master_pk, p_work_process_pk]
      };
      this.dataList_tab2_dt = await this._dsoCall(dso, "select", false);
      let old_group_mat = "";
      let color = ["#f0ffff", "#c6e2ff"];
      let step = 0;
      let color_row = color[step];

      this.dataList_tab2_dt.forEach(element => {
        element.COLOR = "";
        if (old_group_mat == "") {
          old_group_mat = element.GROUP_ITEM_PK;
        }
        if (element.GROUP_ITEM_PK !== null) {
          if (old_group_mat == element.GROUP_ITEM_PK) {
            element.COLOR = color_row;
          } else {
            step++;
            step = step == 1 ? step : 0;
            color_row = color[step];
            element.COLOR = color_row;
          }
        }

        old_group_mat = element.GROUP_ITEM_PK;
      });
    },

    rowPreparedM_tab1(e) {
      // if( e.rowType == "group" )
      // {
      //   e.rowElement.style.backgroundColor = "#ffffff";
      //   e.rowElement.style.fontWeight="Bold"
      // }
     /* if (e.rowType == "data") {
        e.component.refresh(true);
      }*/
    },

    rowPreparedD_tab1(e) {
      if (e.rowType == "group") {
        e.rowElement.style.backgroundColor = "#DCDCDC";
        e.rowElement.style.fontWeight = "Bold";
      }
     /* if (e.rowType == "data") {
        e.component.refresh(true);
      }*/
    },

    OnRowPrepared_grid_tab2(e) {
      //  e.component.refresh(true)
      // if (e.hasOwnProperty("data")) {
      if (e.rowType == "data") {
        if (e.data.COLOR != "") {
          e.rowElement.style.backgroundColor = e.data.COLOR;
          e.rowElement.classList.remove("dx-selection");
          e.rowElement.classList.remove("dx-row-alt");
        }
        //  e.component.refresh(true)
      }
    },
    OnRowPrepared_grid_tab3(e) {
      // if (e.hasOwnProperty("data")) {
      if (e.rowType == "data") {
        // e.component.refresh(true)
        if (e.data.COLOR != "") {
          e.rowElement.style.backgroundColor = e.data.COLOR;
          e.rowElement.classList.remove("dx-selection");
          e.rowElement.classList.remove("dx-row-alt");
        }
      }
    },

    rowPreparedM_tab4(e) {
     /* if (e.rowType == "data") {
        e.component.refresh(true);
      }*/
    },

    rowPreparedD_tab4(e) {
      /*if (e.rowType == "data") {
        e.component.refresh(true);
      }*/
    },

    OncellPrepared_tab3(e) {
      if (e.hasOwnProperty("data")) {
        if (e.column.dataField == "GAP_QTY") {
          if (Number(e.data.GAP_QTY) < 0) {
            e.cellElement.style.backgroundColor = "Red";
          }
        }
        if (
          e.column.dataField == "PRO_ITEM_CODE" ||
          e.column.dataField == "MAT_ITEM_CODE" ||
          e.column.dataField == "ST_MAT_CONS_QTY" ||
          e.column.dataField == "TOTAL_MAT_CONS_QTY"
        ) {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_grid_tab4(e) {
      if (e.hasOwnProperty("data")) {
        if (
          e.column.dataField == "ITEM_CODE" ||
          e.column.dataField == "YIELD"
        ) {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_tab2(e) {
      if (e.hasOwnProperty("data")) {
        if (e.column.dataField == "GAP_QTY") {
          if (Number(e.data.GAP_QTY) < 0) {
            e.cellElement.style.backgroundColor = "Red";
          }
        }
        if (
          e.column.dataField == "ITEM_CODE" ||
          e.column.dataField == "DAILY_IN_QTY" ||
          e.column.dataField == "ST_MAT_CONS_QTY" ||
          e.column.dataField == "END_QTY"
        ) {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_grid_master_tab1(e) {
      if (e.rowType == "data") {
        if (
          e.column.dataField == "ITEM_CODE" ||
          e.column.dataField == "GOOD_QTY" ||
          e.column.dataField == "NG_QTY" ||
          e.column.dataField == "TOTAL_QTY"
        ) {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_grid_detail_tab1(e) {
      if (e.rowType == "data") {
        if (
          e.column.dataField == "ITEM_CODE" ||
          e.column.dataField == "TOTAL_PROD_QTY" ||
          e.column.dataField == "PROD_QTY" ||
          e.column.dataField == "NG_QTY"
        ) {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    async getDatagrid_melt_infor(
      p_tlg_pr_daily_master_pk,
      p_work_process_pk,
      p_product,
      p_mat
    ) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_GRID_MELT_INFOR",
        para: [p_tlg_pr_daily_master_pk, p_work_process_pk, p_product, p_mat]
      };
      this.dataList_melt_info = await this._dsoCall(dso, "select", false);
    },

    onSearchMelt_Info() {
      this.getDatagrid_melt_infor(
        this.dataMaster.PK,
        this.dataMaster.TLG_PB_WORK_PROCESS_PK,
        this.txtProduct_melt,
        this.txtMat_melt
      );
    },

    onSearchMaster(event) {
      this.dataMaster = event.data;
      this.onSearchCallTab(this.dataMaster.PK);
    },

    async onSearchCallTab(p_tlg_pr_daily_master_pk) {
      /*const promises = [
        this.getDataGridMaster_tab1(
          p_tlg_pr_daily_master_pk,
          "",
          "",
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
        this.getDataDetail_tab1(
          p_tlg_pr_daily_master_pk,
          "",
          "",
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
       
        this.getDatagrid_tab2(
          p_tlg_pr_daily_master_pk,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
        this.getDatagrid_melt_infor(
          p_tlg_pr_daily_master_pk,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
        this.getDatagrid_tab4(
          p_tlg_pr_daily_master_pk,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
        this.getDatagrid_2_tab4(
          p_tlg_pr_daily_master_pk,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
        this.$refs.grdTab3.loadData(),
        this.$refs.grdTab4.loadData()
      ];
      await Promise.all(promises);*/
      setTimeout(()=>{
        this.getDatagrid_melt_infor(
          p_tlg_pr_daily_master_pk,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        )
        this.onSearchData()
       , 500})
      this.txtFromDate_P = this.dataMaster.CLOSE_DT;
      this.txtToDate_P = this.dataMaster.CLOSE_DT;
      if (this.lstCompany_p != this.dataMaster.TCO_COMPANY_PK) {
        this.lstCompany_p = this.dataMaster.TCO_COMPANY_PK;
      }
      if (this.lstFactoryP != this.dataMaster.TLG_PR_FACTORY_PK) {
        this.lstFactoryP = this.dataMaster.TLG_PR_FACTORY_PK;
      }
      if (this.lstProcess_P != this.dataMaster.TLG_PB_PROCESS_PK) {
        this.lstProcess_P = this.dataMaster.TLG_PB_PROCESS_PK;
      }
    },
    async onSearchTab1() {
      const promises = [
        this.getDataGridMaster_tab1(
          this.dataMaster.PK,
          this.txtLOT_NO_tab1,
          this.txtItem_tab1,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        ),
        this.getDataDetail_tab1(
          this.dataMaster.PK,
          this.txtLOT_NO_tab1,
          this.txtItem_tab1,
          this.dataMaster.TLG_PB_WORK_PROCESS_PK
        )
      ];
      await Promise.all(promises);
    },

    OnRowPrepared(e) {
     // e.component.refresh(true);
    },

    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    async getCloseDate() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_4070010_DATE",
        para: [this.lstCompany_p]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        if (result[0].TO_DATE != null) {
          this.txtFromDate_P = result[0].FROM_DATE;
          this.txtToDate_P = result[0].TO_DATE;
        }
      }
    },

    async onSearchData() {
      try {
        if (this.dataMaster.PK == "") {
          return;
        }
       
        switch (this.idTab) {
          case 0:
            this.getDataGridMaster_tab1(
            this.dataMaster.PK,
            "",
            "",
            this.dataMaster.TLG_PB_WORK_PROCESS_PK
          )
          this.getDataDetail_tab1(
            this.dataMaster.PK,
            "",
            "",
            this.dataMaster.TLG_PB_WORK_PROCESS_PK
          )
          break;
          case 1:
            this.getDatagrid_tab2(
              this.dataMaster.PK,
              this.dataMaster.TLG_PB_WORK_PROCESS_PK
            )
             const load_grdTab2_2 = await this.$refs.grdTab2_2.loadData();            
          break;

          case 2:
            const load_data2 = await this.$refs.grdDetail_tab3.loadData();
            break;
          case 3:
            const load_data6 = await this.$refs.grdTab3.loadData();
            break;
          case 4:
            const load_data7 = await this.$refs.grdTab4.loadData();
            break;
           case 5:
            const load_grdTab5_grid1 = await this.$refs.grdTab5_grid1.loadData();
             const load_grdTab5_grid2 = await this.$refs.grdTab5_grid2.loadData();
            /* this.getDatagrid_tab4(
                this.dataMaster.PK,
                this.dataMaster.TLG_PB_WORK_PROCESS_PK
              ),
              this.getDatagrid_2_tab4(
                this.dataMaster.PK,
                this.dataMaster.TLG_PB_WORK_PROCESS_PK
              )*/
            break;
        }
      } catch (e) {
        console.log(e);
      }
    }
  }
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input {
  color: red;
}
.clsTabs {
  background-color: #6886b9;
  font-weight: bold;
  color: "black";
}
</style>
