<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row dense>
    <v-col :md="cols_left" class="clsLeft pa-2">
      <v-row align="center" justify="space-between" dense>
        <v-col md="12" class="pa-0">
          <v-card class="pa-2 py-0" outlined tile>
            <v-row outlined dense align="center" justify="space-between" class="pa-2" no-gutters>
              <v-col md="12" sm="12" class="d-flex align-center">
                <date-control :type="'months'" :value="modelSearch.P_FROM_MONTH" @returnValue="modelSearch.P_FROM_MONTH = $event" :label="$t('closing_date_from')"> </date-control>
                <date-control :type="'months'" :value="modelSearch.P_TO_MONTH" @returnValue="modelSearch.P_TO_MONTH = $event" :label="$t('closing_date_to')"> </date-control>
                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchLeft">
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                <v-select :label="$t('company')" v-model="modelSearch.P_COMPANY_PK" :items="itemCompanyS" item-text="PARTNER_NAME" item-value="PK" persistent-hint :disabled="isProcessing" dense hide-details></v-select>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12" sm="12" lg="12" xl="12" cols="12" class="py-1">
                <v-select :label="$t('factory')" v-model="modelSearch.P_FACTORY_PK" :items="itemFactoryS" item-text="FACTORY_NAME" item-value="PK" persistent-hint :disabled="isProcessing" dense hide-details></v-select>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col md="12">
                <DataGridView ref="grdLeft" :filterRow='true' :max_height="heightGridLeft + 50" :header="header01" sel_procedure="LG_SEL_4070080" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[modelSearch.P_FROM_MONTH, modelSearch.P_TO_MONTH, modelSearch.P_COMPANY_PK, modelSearch.P_FACTORY_PK]" @is_process="isProcessing = $event" @cellClick="cellClickGrid1" />
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
    <v-col :md="cols_right" class="pa-2">
      <v-card class="pa-2 py-0" outlined tile>
        <v-row dense class="pa-2" style="background-color:#e6e6ff">
          <!--   <v-card dense tile v-resize="onResize" > -->
          <v-col cols="3">
            <v-select :label="$t('company')" v-model="modelLoad.P_TCO_COMPANY_PK" :items="itemCompany_P" item-text="PARTNER_NAME" item-value="PK" persistent-hint :disabled="isProcessing" dense hide-details class="pr-2"></v-select>
          </v-col>
          <v-col cols="2">
            <date-control :type="'months'" :value="modelLoad.P_MONTH" @returnValue="modelLoad.P_MONTH = $event" :label="$t('month')"> </date-control>
          </v-col>
          <v-col cols="2">
            <v-select v-model="modelLoad.P_FACTORY_PK" :items="itemFactoryP" item-text="FACTORY_NAME" item-value="PK" :label="$t('factory')" persistent-hint dense hide-details class="pl-2 pr-2" />
          </v-col>
          <v-col cols="5">
            <div class="d-flex justify-end">
              <BaseButton icon_type="process" :btn_text="$t('process')" :disabled="isProcessing" @onclick="onLoad" />
              <BaseButton icon_type="popup" :btn_text="$t('load_bom')" :disabled="isProcessing" @onclick="onOpenBOM" />
              <BaseButton icon_type="popup" :btn_text="$t('load_end_wip')" :disabled="isProcessing" @onclick="onOpenEndWip" />
            </div>
          </v-col><!-- </v-card> -->
        </v-row>
        <v-row align="center" justify="space-between" dense>
          <v-col md="12" class="d-flex align-center">
            <div class="d-flex">
              <v-btn class="ma-1 pr-1" icon tile color="success" @click="onShowLeft">
                <v-icon>{{ this.isShowLeft == true ? "mdi-arrow-left-thick" : "mdi-arrow-right-thick" }}</v-icon>
              </v-btn>
              <date-control :type="'months'" :value="dataMaster.CLOSE_MONTH" @returnValue="dataMaster.CLOSE_MONTH = $event" :label="$t('month')"> </date-control>
              <v-text-field dense hide-details readonly :label="$t('charger_name')" v-model="dataMaster.CHARGER_NAME" :clearable="false" class="pr-2" />
              <date-picker @returnValue="dataMaster.CLOSE_DT = $event" :label="$t('closed date')" :isDisabled="false" :inputValue="dataMaster.CLOSE_DT" />
              <v-select v-model="dataMaster.TLG_PR_FACTORY_PK" :items="itemFactoryS" item-text="FACTORY_NAME" item-value="PK" :label="$t('factory')" disabled persistent-hint dense hide-details class="pl-2 pr-2" />
              <v-text-field dense hide-details readonly :label="$t('status')" v-model="dataMaster.STATUS_NM" :clearable="false" class="pr-2" />
            </div>
            <div class="d-flex justify-end">
              <BaseButton icon_type="more" :btn_text="$t('allocate')" :disabled="isProcessing" @onclick="onAllocate" />
              <BaseButton icon_type="restore" :btn_text="$t('release')" :disabled="isProcessing" @onclick="onRelease" />
              <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="onConfirm" />
              <BaseButton icon_type="cancel" :btn_text="$t('unconfirm')" :disabled="isProcessing" @onclick="onUnConfirm" />
            </div>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" no-gutters class="clsDetail">
          <v-tabs center-active background-color="#F0FFFF" color="black" active-class="clsTabs" height="30px" v-model="idTab" class="rounded">
            <v-tab class="border border-info rounded  btn-secondary" key="0">{{ this.$t("1_product_wip_end") }}</v-tab>
            <v-tab class="border border-info rounded  btn-secondary" key="1">{{ this.$t("2_line_input_mat_semi") }}</v-tab>
            <v-tab class="border border-info rounded  btn-secondary" key="2">{{ this.$t("3_consumption_loading") }}</v-tab>
            <v-tab class="border border-info rounded  btn-secondary" key="3">{{ this.$t("4_end_pro") }}</v-tab>
            <v-tab class="border border-info rounded  btn-secondary" key="4">{{ this.$t("5_summary") }}</v-tab>
            <v-tab class="border border-info rounded  btn-secondary" key="5">{{ this.$t("6_routing") }}</v-tab>
            <v-tab class="border border-info rounded  btn-secondary" key="6">{{ this.$t("7_stock_mat") }}</v-tab>
            <v-tabs-items v-model="idTab">
              <v-tab-item key="0">
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field clearable dense hide-details :label="$t('wi_no')" v-model="modelSearchTab1.P_WI_NO" @keypress.enter="onSearchData" />
                    <v-text-field clearable dense hide-details :label="$t('item')" v-model="modelSearchTab1.P_ITEM_NAME" @keypress.enter="onSearchData" />
                    <v-select :label="$t('operating_time')" v-model="modelSearchTab1.P_OPERATING_TIME" :items="itemOperatingType" item-text="NAME" item-value="CODE" persistent-hint :disabled="isProcessing" dense hide-details></v-select>
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row no-gutters class="pb-2">
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DataGridView ref="grdTab1_G1" :filterRow='true' :max_height="heigthTab1_G1" :header="header02" sel_procedure="LG_SEL_4070080_T1_G1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[ modelSearchTab1.P_MASTER_PK, modelSearchTab1.P_ITEM_NAME, modelSearchTab1.P_TLG_PB_PROCESS_PK, modelSearchTab1.P_OPERATING_TIME, modelSearchTab1.P_WI_NO, modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK ]" @is_process="isProcessing = $event" />
                    </v-card>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DataGridView ref="grdTab1_G2" :filterRow='true' :max_height="heigthTab1_G2" :header="header03" sel_procedure="LG_SEL_4070080_T1_G2" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[ modelSearchTab1.P_MASTER_PK, modelSearchTab1.P_ITEM_NAME, modelSearchTab1.P_TLG_PB_PROCESS_PK, modelSearchTab1.P_OPERATING_TIME, modelSearchTab1.P_WI_NO, modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK ]" @is_process="isProcessing = $event" />
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="1">
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field clearable dense hide-details :label="$t('wi no')" v-model="modelSearchTab1.P_WI_NO_T2" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('item')" v-model="modelSearchTab1.P_ITEM_NAME_T2" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('group mat')" v-model="modelSearchTab1.P_GROUP_ITEM_T2" @keypress.enter="onSearchData" class="pr-1" />
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                    <v-tooltip bottom> <template v-slot:activator="{ on }">
                        <v-btn icon tile :disabled="isProcessing" @click="onMapping(1)" v-on="on" :loading="isProcessing" color="success">
                          <v-icon>mdi-group</v-icon>
                        </v-btn>
                      </template> <span>{{ $t("group") }}</span> </v-tooltip>
                    <v-tooltip bottom> <template v-slot:activator="{ on }">
                        <v-btn icon tile :disabled="isProcessing" @click="onMapping(2)" v-on="on" color="success" :loading="isProcessing">
                          <v-icon>mdi-do-not-disturb</v-icon>
                        </v-btn>
                      </template> <span>{{ $t("release") }}</span> </v-tooltip>
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSave" :loading="isProcessing">
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <DataGridView ref="grdTab2" :filterRow='true' :max_height="heigthTab2" :header="header04" sel_procedure="LG_SEL_4070080_T2_G1" upd_procedure="LG_UPD_4070080_T2_G1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                                      modelSearchTab1.P_MASTER_PK, modelSearchTab1.P_ITEM_NAME_T2, modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK_T2,
                                      modelSearchTab1.P_WI_NO_T2, modelSearchTab1.P_GROUP_ITEM_T2, modelSearchTab1.P_LINE_T2
                                    ]" :update_paras="['PK', 'MAT_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'GAP_QTY', 'END_QTY_PRO', 'GROUP_ITEM_PK'
                                    ]" @is_process="isProcessing = $event" />
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="2">
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field clearable dense hide-details :label="$t('product')" v-model="modelSearchTab1.P_ITEM_PRO_T3" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('material')" v-model="modelSearchTab1.P_ITEM_MAT_T3" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('group_mat')" v-model="modelSearchTab1.P_GROUP_ITEM_T3" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('wi_no')" v-model="modelSearchTab1.P_WI_NO_T3" @keypress.enter="onSearchData" class="pr-1" />
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <DataGridView ref="grdTab3" :filterRow='true' :max_height="heigthTab3" :header="header05" sel_procedure="LG_SEL_4070080_T3_G1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[ modelSearchTab1.P_MASTER_PK, modelSearchTab1.P_ITEM_PRO_T3, modelSearchTab1.P_ITEM_MAT_T3, modelSearchTab1.P_TLG_PB_PROCESS_PK, modelSearchTab1.P_GROUP_ITEM_T3, modelSearchTab1.P_WI_NO_T3, modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK ]" @is_process="isProcessing = $event" />
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="3">
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field clearable dense hide-details :label="$t('product')" v-model="modelSearchTab1.P_ITEM_PRO_T4" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('material')" v-model="modelSearchTab1.P_ITEM_MAT_T4" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('group_mat')" v-model="modelSearchTab1.P_GROUP_ITEM_T4" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('wi_no')" v-model="modelSearchTab1.P_WI_NO_T4" @keypress.enter="onSearchData" class="pr-1" />
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <DataGridView ref="grdTab4" :filterRow='true' :max_height="heigthTab4" :header="header06" sel_procedure="LG_SEL_4070080_T4_G1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelSearchTab1.P_MASTER_PK, this.modelSearchTab1.P_ITEM_PRO_T4, this.modelSearchTab1.P_ITEM_MAT_T4, this.modelSearchTab1.P_TLG_PB_PROCESS_PK, this.modelSearchTab1.P_GROUP_ITEM_T4, this.modelSearchTab1.P_WI_NO_T4, this.modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK]" @is_process="isProcessing = $event" />
              </v-tab-item>
              <v-tab-item key="4">
                <v-row no-gutters class="pb-2">
                  <v-col md="12" class="py-0">
                    <DataGridView ref="grdTab5" :filterRow='true' :max_height="heigthTab5" :header="this.header_t5" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelSearchTab1.P_MASTER_PK, this.modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK, '2']" sel_procedure="LG_SEL_4070080_T5_G1" @is_process="isProcessing = $event" />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-select :label="$t('check_note')" v-model="modelSearchTab1.P_CHECK_NOTE_5" :items="itemCheckNote" item-text="NAME" item-value="CODE" persistent-hint :disabled="isProcessing" dense hide-details></v-select>
                    <v-select :label="$t('input_type')" v-model="modelSearchTab1.P_INPUT_TYPE_5" :items="itemInputType" item-text="NAME" item-value="CODE" persistent-hint :disabled="isProcessing" dense hide-details></v-select>
                    <v-text-field clearable dense hide-details :label="$t('item ')" v-model="modelSearchTab1.P_ITEM_5" @keypress.enter="onSearchData" class="pr-1" />
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col md="12" class="py-0">
                    <DataGridView ref="grdTab6" :filterRow='true' :max_height="heigthTab6" :header="header07" sel_procedure="LG_SEL_4070080_T5_G2" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelSearchTab1.P_MASTER_PK, this.modelSearchTab1.P_TLG_PB_PROCESS_PK, this.modelSearchTab1.P_CHECK_NOTE_5, this.modelSearchTab1.P_INPUT_TYPE_5, this.modelSearchTab1.P_ITEM_5, this.modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK]" upd_procedure="LG_UPD_4070080_T5_G2" :update_paras="['CHECKNOTE', 'WP_NAME', 'NULL', 'ITEM_CODE', 'ITEM_NAME', 'PRO_QTY', 'DEFECT_QTY', 'END_QTY', 'RATIO', 'CONS_QTY', 'NET_WEIGHT', 'YIELD', 'MIX_YN', 'CHECK_NOTE', 'INPUT_TYPE', 'BY_PRODUCT_QTY', 'LOSS_QTY', 'TLG_IT_ITEM_PK', 'TLG_PB_WORK_PROCESS_PK', 'TLG_PB_LINE_PK', 'GROUP_ITEM_PK', 'TLG_PR_MONTH_RATIO_PK', 'END_CONS_QTY', 'END_YIELD']" @is_process="isProcessing = $event" />
                  </v-col>
                </v-row>
              </v-tab-item>
              <v-tab-item key="5">
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field clearable dense hide-details :label="$t('product')" v-model="modelSearchTab1.P_ITEM_6" @keypress.enter="onSearchData" class="pr-1" />
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <DataGridView ref="grdTab7" :filterRow='true' :max_height="heigthTab7" :header="header08" sel_procedure="LG_SEL_4070080_T6_G1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelSearchTab1.P_MASTER_PK, this.modelSearchTab1.P_ITEM_6]" @is_process="isProcessing = $event" />
              </v-tab-item>
              <v-tab-item key="6">
                <v-row align="center" justify="space-between" no-gutters class="pt-1">
                  <v-col md="12" sm="12" class="d-flex align-center">
                    <v-text-field clearable dense hide-details :label="$t('product')" v-model="modelSearchTab1.P_ITEM_7" @keypress.enter="onSearchData" class="pr-1" />
                    <v-text-field clearable dense hide-details :label="$t('raw material')" v-model="modelSearchTab1.P_MAT_ITEM_7" @keypress.enter="onSearchData" class="pr-1" />
                    <v-btn icon tile :color="currentTheme" @click="onSearchData" :disabled="isProcessing" :loading="isProcessing">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <DataGridView ref="grdTab8" :filterRow='true' :max_height="heigthTab8" :header="header09" sel_procedure="LG_SEL_4070080_T7_G1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                                  this.modelSearchTab1.P_MASTER_PK, this.modelSearchTab1.P_ITEM_7, this.modelSearchTab1.P_MAT_ITEM_7
                                ]" @is_process="isProcessing = $event" />
              </v-tab-item>
            </v-tabs-items>
          </v-tabs>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <v-dialog v-model="dialog_bom" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t("bom_for_group") }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialog_bom = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row align="center" justify="space-between" no-gutters class="pt-2">
          <v-col cols="12" class="d-flex align-center">
            <v-tabs center-active background-color="#BDBDBD" color="black" active-class="clsTabs" height="30px" v-model="idTab_BOM">
              <v-tab key="0">{{ $t("manage") }}</v-tab>
              <v-tab key="1">{{ $t("checking") }}</v-tab>
              <v-tabs-items v-model="idTab_BOM">
                <v-tab-item key="0">
                  <v-row no-gutters>
                    <v-col cols="4" class="clsLeft pa-2">
                      <v-card class="pa-2 py-0" tile>
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="12" sm="12" class="d-flex align-center">
                            <date-control :type="'months'" :value="modelSearchBOM.P_MONTH" @returnValue="modelSearchBOM.P_MONTH = $event" :label="$t('month')"> </date-control>
                            <v-select v-model="modelSearchBOM.P_TCO_ITEMGRP_PK" :items="itemGroup" item-text="GRP_NM" item-value="PK" :label="$t('group')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-text-field dense hide-details :label="$t('item')" v-model="modelSearchBOM.P_ITEM" :clearable="false" class="pr-2" @keypress.enter="onSearchBOM('1')" />
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchBOM('1')">
                              <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                          </v-col>
                        </v-row>
                      </v-card>
                      <DataGridView ref="grdBOM_T1_G1" :filterRow='true' :max_height="heigthBOM_T1_G1" :header="header10" sel_procedure="LG_SEL_4070080_POP_BOM_1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelSearchBOM.P_TCO_ITEMGRP_PK, this.modelSearchBOM.P_ITEM, this.modelSearchBOM.P_MONTH]" @is_process="isProcessing = $event" @cellClick="cellClickGridBOM" @cellDblClick="cellDblClickBOM" />
                    </v-col>
                    <v-col cols="8" class="clsLeft pa-2">
                      <v-card class="pa-2 py-0" tile>
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="12" sm="12" class="d-flex align-center">
                            <v-btn tile color="primary" :disabled="isProcessing" :loading="isProcessing" @click="onGetSTBOM" small> {{ $t("get_st_bom") }} </v-btn> <span>&nbsp;</span>
                            <v-btn color="primary" :disabled="modelSearchBOM.P_PARENT_PK_T2 == '' ? true : false" :loading="isProcessing" @click="onGetFreeItem" small class="pr-2"> {{ $t("get_material") }} </v-btn> <span>&nbsp; </span>
                            <v-text-field dense hide-details clearable :label="$t('item')" v-model="modelSearchBOM.P_MAT_ITEM_T2" class="pr-2" @keypress.enter="onSearchBOM('2')" />
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchBOM('2')">
                              <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :disabled="isProcessing" @click="onDelBOM('2')" v-on="on" color="error" :loading="isProcessing">
                                  <v-icon>mdi-delete</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("delete") }}</span> </v-tooltip>
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSaveBOM('2')" v-on="on" :loading="isProcessing">
                                  <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("save") }}</span> </v-tooltip>
                          </v-col>
                        </v-row>
                      </v-card>
                      <DataGridView ref="grdBOM_T1_G2" :filterRow='true' :max_height="heigthBOM_T1_G2" :header="header11" sel_procedure="LG_SEL_4070080_POP_BOM_2" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelSearchBOM.P_PARENT_PK_T2, this.modelSearchBOM.P_MAT_ITEM_T2, this.modelSearchBOM.P_MONTH]" upd_procedure="LG_UPD_4070080_POP_BOM_2" :update_paras="['SEQ', 'PK', 'PARENT_PK', 'CHILD_PK', 'ITEM_CODE', 'ITEM_NAME', 'CUST_ITEM_CODE', 'CUST_ITEM_NAME', 'CHILD_UOM', 'LOT_QTY', 'NEED_QTY', 'LOSS_RATE', 'CONS_QTY', 'CHILD_REF_UOM', 'NEED_REF_QTY', 'DESCRIPTION', 'P_C', 'TLG_PB_WORK_PROCESS_PK', 'SOURCING_TYPE', 'APPLY_FROM', 'APPLY_TO', 'BOM_UOM', 'BOM_LEAF_YN', 'REF_UOM', 'REF_UOM', 'CHILD_MAIN_YN', 'CLOSE_MONTH']" @is_process="isProcessing = $event" :default_value="{ SOURCING_TYPE: this.modelSearchBOM.SOURCING_TYPE, APPLY_FROM: this.modelSearchBOM.APPLY_FROM, APPLY_TO: this.modelSearchBOM.APPLY_TO, BOM_UOM: this.modelSearchBOM.BOM_UOM, TLG_PB_WORK_PROCESS_PK: this.modelSearchBOM.TLG_PB_WORK_PROCESS_PK, CLOSE_MONTH: this.modelSearchBOM.P_MONTH }" />
                    </v-col>
                  </v-row>
                </v-tab-item>
                <v-tab-item key="1">
                  <v-row no-gutters>
                    <v-col cols="12" class="clsLeft pa-2">
                      <v-card class="pa-2 py-0" tile>
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="12" sm="12" class="d-flex align-center">
                            <date-control :type="'months'" :value="modelBOMCK.P_MONTH" @returnValue="modelBOMCK.P_MONTH = $event" :label="$t('month')"> </date-control>
                            <v-text-field dense hide-details :label="$t('product_semi_item')" v-model="modelBOMCK.P_ITEM_PRO" :clearable="false" class="pr-2" @keypress.enter="onSearchBOM('3')" />
                            <v-text-field dense hide-details :label="$t('mat_semi_item')" v-model="modelBOMCK.P_ITEM_MAT" :clearable="false" class="pr-2" @keypress.enter="onSearchBOM('3')" />
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchBOM('3')">
                              <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                          </v-col>
                        </v-row>
                      </v-card>
                      <DataGridView ref="grdBOMCK" :filterRow='true' :max_height="heigthBOMCK" :header="header12" sel_procedure="LG_SEL_4070080_POP_BOM_CK" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelBOMCK.P_MONTH, this.modelBOMCK.P_ITEM_PRO, this.modelBOMCK.P_ITEM_MAT]" @is_process="isProcessing = $event" />
                    </v-col>
                  </v-row>
                </v-tab-item>
              </v-tabs-items>
            </v-tabs>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
  <confirm-dialog ref="confirm_del_BOM" @onConfirm="onSaveBOM('2')"></confirm-dialog>
  <confirm-dialog ref="confirm_del_end_wip" @onConfirm="onSaveEndWip('1')"></confirm-dialog>

  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
  <v-dialog v-model="dialog_wp" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t("work_process") }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialog_wp = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row align="center" justify="space-between" no-gutters class="pt-2">
          <v-col cols="12" class="d-flex align-center">
            <v-select v-model="moldWP.P_PROCESS_PK" :items="itemWProcess" item-text="PROCESS_NAME" item-value="PK" :label="$t('process')" persistent-hint hide-details dense class="pl-2 pr-2" />
            <v-text-field dense hide-details :label="$t('work_process')" v-model="moldWP.P_SEARCH_NM" clearable class="pr-2" @keypress.enter="onSearchProcess" />
            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchProcess">
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="pt-2">
          <v-col cols="12" class="d-flex align-center">
            <DataGridView ref="grdWP" :filterRow='true' :max_height="heigthgrdWP" :header="header13" sel_procedure="LG_SEL_4070080_POP_WPROCESS" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[ this.moldWP.P_PROCESS_PK, this.moldWP.P_SEARCH_NM ]" @is_process="isProcessing = $event" @cellDblClick="cellDblClickWP" />
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>

  <v-dialog v-model="dialog_end_wip" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t("end_wip") }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialog_end_wip = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row align="center" justify="space-between" no-gutters class="pt-2">
          <v-col cols="12" class="d-flex align-center">
            <v-tabs center-active background-color="#BDBDBD" color="black" active-class="clsTabs" height="30px" v-model="idTab_ENDWIP">
              <v-tab key="0">{{ $t("wip_end") }}</v-tab>
              <v-tab key="1">{{ $t("input_end") }}</v-tab>
              <v-tabs-items v-model="idTab_ENDWIP">
                <v-tab-item key="0">
                  <v-row no-gutters>
                    <v-col cols="12" class="clsLeft pa-2">
                      <v-card class="pa-2 py-0" tile>
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="12" sm="12" class="d-flex align-center">
                            <date-control :type="'months'" :value="modelENDWIP.P_MONTH" @returnValue="modelENDWIP.P_MONTH = $event" :label="$t('month')"> </date-control>
                            <v-select v-model="modelENDWIP.P_TCO_COMPANY_PK" :items="itemCompany_P" item-text="PARTNER_NAME" item-value="PK" :label="$t('company')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-select v-model="modelENDWIP.P_TLG_PR_FACTORY_PK" :items="itemFactoryENDWIP" item-text="FACTORY_NAME" item-value="PK" :label="$t('factory')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-select v-model="modelENDWIP.P_TLG_PB_WORK_PROCESS_PK" :items="itemWorkProcess2" item-text="WP_NAME" item-value="PK" :label="$t('process')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-text-field dense hide-details :label="$t('item')" v-model="modelENDWIP.P_ITEM_PRO" :clearable="false" class="pr-2" @keypress.enter="onSearchENDWIP('1')" />
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchENDWIP('1')">
                              <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :disabled="isProcessing" :loading="isProcessing" @click="onAdd_ENDWIP" v-on="on" color="success">
                                  <v-icon>mdi-plus-thick</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("add_new") }}</span> </v-tooltip>
                            <v-select v-model="modelENDWIP.P_PERIOD_YN" :items="itemPeriod" item-text="NAME" item-value="CODE" :label="$t('get_period')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :disabled="isProcessing" @click="onLoadEndWip('1')" v-on="on" color="primary" :loading="isProcessing">
                                  <v-icon>mdi-cog</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("load") }}</span> </v-tooltip>
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :disabled="isProcessing" :loading="isProcessing" v-on="on" color="error" @click="onDel_ENDWIP('1')">
                                  <v-icon>mdi-delete</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("delete") }}</span> </v-tooltip>
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" v-on="on" :loading="isProcessing" @click="onSaveEndWip('1')">
                                  <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("save") }}</span> </v-tooltip>
                          </v-col>
                        </v-row>
                      </v-card>
                      <DataGridView ref="grdWIPEND" :filterRow='true' :max_height="heigthWIPEND" :header="header14" sel_procedure="LG_SEL_4070080_END" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelENDWIP.P_MONTH, this.modelENDWIP.P_TCO_COMPANY_PK, this.modelENDWIP.P_TLG_PR_FACTORY_PK, this.modelENDWIP.P_TLG_PB_WORK_PROCESS_PK, this.modelENDWIP.P_ITEM_PRO]" upd_procedure="LG_UPD_4070080_END" :update_paras="['PK', 'TLG_PB_WORK_PROCESS_PK', 'ITEM_CODE', 'ITEM_NAME', 'BEGIN_QTY', 'WI_IN_QTY', 'PRO_QTY', 'END_QTY', 'INPUT_END_QTY', 'TCO_COMPANY_PK', 'CLOSE_MONTH', 'TLG_PR_FACTORY_PK']" @is_process="isProcessing = $event" />
                    </v-col>
                  </v-row>
                </v-tab-item>
                <v-tab-item key="1">
                  <v-row no-gutters>
                    <v-col cols="12" class="clsLeft pa-2">
                      <v-card class="pa-2 py-0" tile>
                        <v-row align="center" justify="space-between" no-gutters>
                          <v-col md="12" sm="12" class="d-flex align-center">
                            <date-control :type="'months'" :value="modelINPUTWIP.P_MONTH" @returnValue="modelINPUTWIP.P_MONTH = $event" :label="$t('month')"> </date-control>
                            <v-select v-model="modelINPUTWIP.P_TCO_COMPANY_PK" :items="itemCompany_P" item-text="PARTNER_NAME" item-value="PK" :label="$t('company')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-select v-model="modelINPUTWIP.P_TLG_PR_FACTORY_PK" :items="itemFactoryINPUTEND" item-text="FACTORY_NAME" item-value="PK" :label="$t('factory')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-select v-model="modelINPUTWIP.P_TLG_PB_WORK_PROCESS_PK" :items="itemWorkProcess2" item-text="WP_NAME" item-value="PK" :label="$t('process')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-select v-model="modelINPUTWIP.P_TLG_IN_WAREHOUSE_PK" :items="itemWarehouse" item-text="WH_NAME" item-value="PK" :label="$t('warehouse')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-text-field dense hide-details :label="$t('item')" v-model="modelINPUTWIP.P_MAT_ITEM" :clearable="false" class="pr-2" @keypress.enter="onSearchINPUTWIP('1')" />
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchINPUTWIP('1')">
                              <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                            <v-select v-model="modelENDWIP.P_PERIOD_YN" :items="itemPeriod" item-text="NAME" item-value="CODE" :label="$t('get_period')" persistent-hint hide-details dense class="pl-2 pr-2" />
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :disabled="isProcessing" @click="onLoadInputWip('1')" v-on="on" color="primary" :loading="isProcessing">
                                  <v-icon>mdi-cog</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("load") }}</span> </v-tooltip>
                            <v-tooltip bottom> <template v-slot:activator="{ on }">
                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" v-on="on" :loading="isProcessing" @click="onSaveInputWip('1')">
                                  <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                              </template> <span>{{ $t("save") }}</span> </v-tooltip>
                          </v-col>
                        </v-row>
                      </v-card>
                      <DataGridView ref="grdInputEnd" :filterRow='true' :max_height="heigthInputEnd" :header="header15" sel_procedure="LG_SEL_4070080_INPUT_WIP" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[this.modelINPUTWIP.P_MONTH, this.modelINPUTWIP.P_TCO_COMPANY_PK, this.modelINPUTWIP.P_TLG_PB_WORK_PROCESS_PK, this.modelINPUTWIP.P_MAT_ITEM, this.modelINPUTWIP.P_TLG_IN_WAREHOUSE_PK, this.modelINPUTWIP.P_FACTORY_PK]" upd_procedure="LG_UPD_4070080_INPUT_WIP" :update_paras="['PK', 'TLG_PB_WORK_PROCESS_PK', 'ITEM_CODE', 'ITEM_NAME', 'BEGIN_QTY', 'WI_IN_QTY', 'PRO_QTY', 'END_QTY', 'INPUT_END_QTY', 'TCO_COMPANY_PK', 'CLOSE_MONTH', 'TLG_PR_FACTORY_PK']" @is_process="isProcessing = $event" />
                    </v-col>
                  </v-row>
                </v-tab-item>
              </v-tabs-items>
            </v-tabs>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import DateControl from "@/components/control/DateControl";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";

import {
  exportDataGrid
} from "devextreme/excel_exporter";
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    DateControl,
    DataGridView,
    confirmDialog,
    FreeItemDialog,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog")
  },

  data: () => ({
    header01: [],
    header02: [],
    header03: [],
    header04: [],
    header05: [],
    header06: [],
    header07: [],
    header08: [],
    header09: [],
    header10: [],
    header11: [],
    header12: [],
    header13: [],
    header14: [],
    header15: [],
    header16: [],
    modelSearch: {
      P_FROM_MONTH: "",
      P_TO_MONTH: "",
      P_COMPANY_PK: "",
      P_FACTORY_PK: ""
    },
    itemFactoryS: [],
    itemGroup: [],
    dialog_wp: false,
    moldWP: {
      P_PROCESS_PK: "",
      P_SEARCH_NM: ""
    },
    modelINPUTWIP: {
      P_MONTH: "",
      P_TCO_COMPANY_PK: "",
      P_TLG_PB_WORK_PROCESS_PK: "",
      P_MAT_ITEM: "",
      P_TLG_IN_WAREHOUSE_PK: "",
      P_FACTORY_PK: "",
      P_PERIOD_YN: "Y"
    },
    itemWarehouse: [],
    dialog_end_wip: false,
    idTab_ENDWIP: "0",
    itemWorkProcess: [],
    itemWorkProcess2: [],
    modelSearchTab1: {
      P_MASTER_PK: "",
      P_ITEM_NAME: "",
      P_TLG_PB_PROCESS_PK: "",
      P_OPERATING_TIME: "A",
      P_WI_NO: "",
      P_TLG_PB_WORK_PROCESS_PK: "",
      P_ITEM_NAME_T2: "",
      P_TLG_PB_WORK_PROCESS_PK_T2: "",
      P_WI_NO_T2: "",
      P_GROUP_ITEM_T2: "",
      P_LINE_T2: "",
      P_ITEM_PRO_T3: "",
      P_ITEM_MAT_T3: "",
      P_GROUP_ITEM_T3: "",
      P_WI_NO_T3: "",
      P_ITEM_PRO_T4: "",
      P_ITEM_MAT_T4: "",
      P_GROUP_ITEM_T4: "",
      P_WI_NO_T4: "",
      P_CHECK_NOTE_5: "",
      P_INPUT_TYPE_5: "",
      P_ITEM_5: "",
      P_ITEM_6: "",
      P_ITEM_7: "",
      P_MAT_ITEM_7: ""
    },
    modelENDWIP: {
      P_MONTH: "",
      P_TCO_COMPANY_PK: "",
      P_TLG_PR_FACTORY_PK: "",
      P_TLG_PB_WORK_PROCESS_PK: "",
      P_ITEM_PRO: "",
      P_PERIOD_YN: ""
    },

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
      TCO_COMPANY_PK: "",
      CLOSE_MONTH: "",
      TLG_PR_FACTORY_PK: "",
      CHARGER_PK: "",
      EMP_ID: "",
      CHARGER_NAME: "",
      CRT_DT: "",
      STATUS_NM: "",
      STATUS: "",
      _rowstatus: ""
    },
    modelSearchBOM: {
      P_TCO_ITEMGRP_PK: "",
      P_ITEM: "",
      P_MONTH: "",
      P_PARENT_PK_T2: "",
      P_MAT_ITEM_T2: "",
      SOURCING_TYPE: "",
      APPLY_FROM: "",
      APPLY_TO: "",
      BOM_UOM: "",
      TLG_PB_WORK_PROCESS_PK: ""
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
    idTab_BOM: "0",
    gdpFormatNumber4: 5,
    header_t5: [
      { dataField: "CODE", caption: "CODE", allowEditing: false },
      { dataField: "ITEM", caption: "ITEM", allowEditing: false },
      { dataField: "FORMULA", caption: "FORMULA", allowEditing: false },
      { dataField: "UOM", caption: "UOM", allowEditing: false }
    ],
    itemCheckNote: [{ CODE: "1", NAME: "Normal" }, { CODE: "2", NAME: "Gap 5%" }, { CODE: "", NAME: "ALL" } ],
    itemInputType: [],
    modelLoad: {
      P_MONTH: "",
      P_TCO_COMPANY_PK: "",
      P_FACTORY_PK: "",
      P_CHARGER_PK: "",
      P_CHARGER_NAME: ""
    },
    dialog_bom: false,
    itemWProcess: [],
    UNIQUEID_BOM: "",
    modelBOMCK: {
      P_MONTH: "",
      P_ITEM_PRO: "",
      P_ITEM_MAT: ""
    },
    itemFactoryENDWIP: [],
    itemPeriod: [],
    itemFactoryINPUTEND: []
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    itemOperatingType() {
      return [{ CODE: "A", NAME: "ALL" }, { CODE: "B", NAME: ">0" }, { CODE: "C", NAME: "=0" } ];
    },

    heightGridLeft() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthTab1_G1() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight * 0.3; break; case "xl": return this.windowHeight * 0.3; break; default: return this.windowHeight * 0.3; } },
    heigthTab1_G2() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - this.windowHeight * 0.3 - 300; break; case "xl": return this.windowHeight - this.windowHeight * 0.3 - 300; break; default: return this.windowHeight - this.windowHeight * 0.3 - 300; } },
    heigthTab2() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthTab3() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthTab4() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthTab5() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight * 0.3; break; case "xl": return this.windowHeight * 0.3; break; default: return this.windowHeight * 0.3; } },
    heigthTab6() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - this.windowHeight * 0.3 - 300; break; case "xl": return this.windowHeight - this.windowHeight * 0.3 - 300; break; default: return this.windowHeight - this.windowHeight * 0.3 - 300; } },
    heigthTab7() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthTab8() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthBOM_T1_G1() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthBOM_T1_G2() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthgrdWP() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthBOMCK() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } },
    heigthWIPEND() { switch (this.$vuetify.breakpoint.name) { case "lg": return this.windowHeight - 300; break; case "xl": return this.windowHeight - 300; break; default: return this.windowHeight - 300; } }
  },
  mounted() {
    this.InnitList();
  },

  created() {
    this.initHeader()
  },
  watch: {
    "dataMaster.PK"(value) {
      setTimeout(() => {
        this.onSearchData();
      }, 200);
    },
    idTab(val) {
      setTimeout(() => {
        this.onSearchData();
      }, 200);
    },
    "modelLoad.P_TCO_COMPANY_PK": {
      immediate: true,
      async handler(val) {
        //this.getFactory(val);

        this.itemFactoryP = await this.getDataList("LG_SEL_4070080_FACTORY", [val]);
        if (this.itemFactoryP.length > 0) {
          this.modelLoad.P_FACTORY_PK = this.itemFactoryP[0].PK;
        }
        this.getCloseDate();
      }
    },

    "modelENDWIP.P_TCO_COMPANY_PK": {
      immediate: true,
      async handler(val) {
        //this.getFactory(val);

        this.itemFactoryENDWIP = await this.getDataList("LG_SEL_4070080_FACTORY", [val]);
      }
    },

    "modelINPUTWIP.P_TCO_COMPANY_PK": {
      immediate: true,
      async handler(val) {
        //this.getFactory(val);

        this.itemFactoryINPUTEND = await this.getDataList("LG_SEL_4070080_FACTORY", [val]);
      }
    },

    lstFactoryP(val) {
      this.getProcess(val);
    },

    "modelSearch.P_COMPANY_PK": {
      immediate: true,
      async handler(val) {
        this.itemFactoryS = await this.getDataList("LG_SEL_4070080_FACTORY", [val]);
        if (this.itemFactoryS.length > 0) {
          this.modelSearch.P_FACTORY_PK = this.itemFactoryS[0].PK;
        }
        const load_1 = await this.getProcess_by_company(val);
      }
    },

    async "dataMaster.TLG_PB_PROCESS_PK"(val) {
      this.getWork_process(val);
    },

    async "dataMaster.TLG_PB_WORK_PROCESS_PK"(val) {
      this.onSearchCallTab(this.dataMaster.PK);
    }
  },

  methods: {
    initHeader(){
      this.header01 = [{ dataField: 'CLOSE_MONTH', caption: this.$t('close_month'), allowEditing: false, dataType: 'month' }, { dataField: 'FACTORY_NAME', caption: this.$t('factory_name'), allowEditing: false }, { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false }, { dataField: 'CHARGER_NAME', caption: this.$t('charger_name'), allowEditing: false }, { dataField: 'CRT_DT', caption: this.$t('crt_dt'), allowEditing: false, dataType: 'date' }]
      
      this.header02 = [ { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'COLOR_NO', caption: this.$t('color_no'), allowEditing: false }, { dataField: 'PRO_UOM', caption: this.$t('uom'), allowEditing: false }, { dataField: 'TOTAL_PRO_QTY', caption: this.$t('Sum_Prod_Qty_1_2_3_4_5_6'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'PRO_QTY', caption: this.$t('prod_in_qty_2'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'ADJ_QTY', caption: this.$t('wip_adjust_3'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'DEFECT_QTY', caption: this.$t('defect_qty_4'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'BY_PRODUCT_QTY', caption: this.$t('by_product_incoming_5'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'REWORK_QTY', caption: this.$t('rework_qty_6'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'BEGIN_QTY', caption: this.$t('wip_begin_qty_7'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'WI_QTY', caption: this.$t('wip_in_qty_8'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY', caption: this.$t('wip_end_system_9'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY_2', caption: this.$t('wip_end_qty_10'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'WEIGHT_WT', caption: this.$t('weighted_working_time'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'WT', caption: this.$t('working_time_man_hour'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'OPER_TIME', caption: this.$t('operating_time_hours'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } ]
      
      this.header03 = [ { dataField: 'WH_NAME', caption: this.$t('work_process'), allowEditing: false } , { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false } , { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false } , { dataField: 'COLOR_NO', caption: this.$t('color_no'), allowEditing: false } , { dataField: 'PRO_UOM', caption: this.$t('uom'), allowEditing: false } , { dataField: 'TOTAL_PRO_QTY', caption: this.$t('Sum_Prod_Qty_1_2_3_4_5_6'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'PRO_QTY', caption: this.$t('prod_in_qty_2'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'ADJ_QTY', caption: this.$t('wip_adjust_3'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'DEFECT_QTY', caption: this.$t('defect_qty_4'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'BY_PRODUCT_QTY', caption: this.$t('by_product_incoming_5'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'REWORK_QTY', caption: this.$t('rework_qty_6'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'BEGIN_QTY', caption: this.$t('wip_begin_qty_7'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'WI_QTY', caption: this.$t('wip_in_qty_8'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'END_QTY', caption: this.$t('wip_end_system_9'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'END_QTY_2', caption: this.$t('wip_end_qty_10'), allowEditing: false, formatFloat: 2, summaryType: 'sum' } , { dataField: 'WEIGHT_WT', caption: this.$t('weighted_working_time'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'WT', caption: this.$t('working_time_man_hour'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'OPER_TIME', caption: this.$t('operating_time_hours'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } ]
      
      this.header04 = [ { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'COLOR_NO', caption: this.$t('color_no'), allowEditing: false }, { dataField: 'MAT_UOM', caption: this.$t('mat_sp_uom'), allowEditing: false }, { dataField: 'WI_NO', caption: this.$t('wi_no'), allowEditing: false }, { dataField: 'WIP_BEGIN_QTY', caption: this.$t('wip_begin_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'MAT_BEGIN_QTY', caption: this.$t('mat_sp_line_beg'), allowEditing: true, formatFloat: 2, summaryType: 'sum' }, { dataField: 'BEGIN_QTY', caption: this.$t('begin_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'LINE_IN_QTY', caption: this.$t('mat_sp_line_in'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'MELT_QTY', caption: this.$t('melt_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'DEFECT_LOSS_QTY', caption: this.$t('defect_loss_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'ST_MAT_CONS_QTY', caption: this.$t('st_cons'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'GAP_QTY', caption: this.$t('gap_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'LINE_OUT_QTY', caption: this.$t('used_qty_actual'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY_PRO', caption: this.$t('wip_end_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY_MAT', caption: this.$t('mat_sp_line_end'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY', caption: this.$t('total_end_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'PRO_UOM', caption: this.$t('prod_uom'), allowEditing: false }, { dataField: 'PRO_LINE_BEGIN_QTY', caption: this.$t('prod_line_beg'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'PRO_LINE_IN_QTY', caption: this.$t('prod_line_in'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'PRO_QTY', caption: this.$t('prod_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'PRO_LINE_END_QTY', caption: this.$t('prod_line_end'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'MAP_QTY', caption: this.$t('qty_for_without_wi'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY_MAT_INPUT', caption: this.$t('end_qty_input'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'GROUP_ITEM_PK', caption: this.$t('group_mat'), allowEditing: true } ]
      
      this.header05 = [ { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false, allowMerge: true } , { dataField: 'ITEM_CODE', caption: this.$t('prod_item'), allowEditing: false, allowMerge: true } , { dataField: 'ITEM_NAME', caption: this.$t('prod_item_name'), allowEditing: false, allowMerge: true } , { dataField: 'COLOR_NO', caption: this.$t('color_no'), allowEditing: false } , { dataField: 'PRO_QTY', caption: this.$t('production_qty'), allowEditing: false, formatFloat: 2, allowMerge: true } , { dataField: 'DEFECT_QTY', caption: this.$t('defect_qty'), allowEditing: false, formatFloat: 2, allowMerge: true } , { dataField: 'MAT_ITEM_CODE', caption: this.$t('input_item_code'), allowEditing: false } , { dataField: 'MAT_ITEM_NAME', caption: this.$t('input_item_name'), allowEditing: false } , { dataField: 'MAT_UOM', caption: this.$t('uom'), allowEditing: false } , { dataField: 'NEED_QTY', caption: this.$t('need_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'MAT_CONS_QTY', caption: this.$t('cons_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'ST_CONS_QTY', caption: this.$t('st_cons_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'USED_QTY', caption: this.$t('used_qty_1'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'GAP_QTY', caption: this.$t('gap_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'MELT_QTY', caption: this.$t('melt_qty_2'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'LOSS_QTY', caption: this.$t('defect_loss_qty_3'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'ACT_MAT_USE_QTY', caption: this.$t('used_qty_final_1_2_3'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } , { dataField: 'WH_NAME', caption: this.$t('wh_out'), allowEditing: false } ]
      
      this.header06 = [{ dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('prod_item'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('prod_item_name'), allowEditing: false }, { dataField: 'PRO_BEGIN_QTY', caption: this.$t('begin_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'PRO_END_QTY', caption: this.$t('end_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'PRO_QTY', caption: this.$t('production_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'MAT_ITEM_CODE', caption: this.$t('input_item_code'), allowEditing: false }, { dataField: 'MAT_ITEM_NAME', caption: this.$t('input_item_name'), allowEditing: false }, { dataField: 'MAT_CONS_QTY', caption: this.$t('cons_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'ST_CONS_QTY', caption: this.$t('st_cons_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'BEGIN_QTY', caption: this.$t('begin_mat_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'USED_QTY', caption: this.$t('out_mat_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'END_QTY', caption: this.$t('end_mat_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'NET_WEIGHT_QTY', caption: this.$t('net_weight_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'LOSS_RATE', caption: this.$t('loss_rate'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'PRO_CODE', caption: this.$t('product_code'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'MAT_IN_QTY', caption: this.$t('mat_used_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }]
      
      this.header07 = [{ dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'PRO_QTY', caption: this.$t('product_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'DEFECT_QTY', caption: this.$t('defect'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY', caption: this.$t('wip_end'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'RATIO', caption: this.$t('ratio'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'CONS_QTY', caption: this.$t('consumption_1'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'NET_WEIGHT', caption: this.$t('net_weight_2'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'YIELD', caption: this.$t('loss_rate'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'MIX_YN', caption: this.$t('without_wi_yn'), allowEditing: false }, { dataField: 'CHECK_NOTE', caption: this.$t('check_note'), allowEditing: false }, { dataField: 'INPUT_TYPE', caption: this.$t('input_type'), allowEditing: false }, { dataField: 'BY_PRODUCT_QTY', caption: this.$t('by_product_waste_3'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'LOSS_QTY', caption: this.$t('net loss_4_4_1_2_3'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }]
      
      this.header08 = [ { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'COLOR_NO', caption: this.$t('color_no'), allowEditing: false }, { dataField: 'WH_ID', caption: this.$t('wh_id'), allowEditing: false }, { dataField: 'WH_NAME', caption: this.$t('wh_name'), allowEditing: false }, { dataField: 'WP_SEQ', caption: this.$t('work_process_seq'), allowEditing: false }, { dataField: 'WP_NAME', caption: this.$t('work_process_name'), allowEditing: false }, { dataField: 'WP_PRO_QTY', caption: this.$t('pro_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'WP_END_QTY', caption: this.$t('end_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'DEFECT_RATIO', caption: this.$t('defect_ratio'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }]
      
      this.header09 = [ { dataField: 'CODE_NM', caption: this.$t('code_nm'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'COLOR_NO', caption: this.$t('color_no'), allowEditing: false }, { dataField: 'WH_ID', caption: this.$t('wh_id'), allowEditing: false }, { dataField: 'WH_NAME', caption: this.$t('wh_name'), allowEditing: false }, { dataField: 'BEGIN_STOCK_QTY', caption: this.$t('begin_stock_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'IN_STOCK_QTY', caption: this.$t('in_stock_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'OUT_STOCK_QTY', caption: this.$t('out_stock_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'END_STOCK_QTY', caption: this.$t('end_stock_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'MAT_ITEM_CODE', caption: this.$t('mat_item_code'), allowEditing: false }, { dataField: 'MAT_ITEM_NAME', caption: this.$t('mat_item_name'), allowEditing: false }, { dataField: 'MAT_UOM', caption: this.$t('mat_uom'), allowEditing: false }, { dataField: 'MAT_WH_NAME', caption: this.$t('mat_wh_name'), allowEditing: false }, { dataField: 'BEGIN_RAW_QTY', caption: this.$t('begin_raw_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'IN_RAW_QTY', caption: this.$t('in_raw_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'OUT_RAW_QTY', caption: this.$t('out_raw_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'END_RAW_QTY', caption: this.$t('end_raw_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'AR_STOCK_QTY', caption: this.$t('ar_stock_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'AR_RAW_QTY', caption: this.$t('ar_raw_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'NEED_QTY', caption: this.$t('need_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'MAT_CONS_QTY', caption: this.$t('mat_cons_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'END_RAW_NEED_QTY', caption: this.$t('end_raw_need_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'END_RAW_BAL_QTY', caption: this.$t('end_raw_bal_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' } ]
      
      this.header10 = [{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'CUST_ITEM_CODE', caption: this.$t('cust_item_code'), allowEditing: false }, { dataField: 'CUST_ITEM_NAME', caption: this.$t('cust_item_name'), allowEditing: false }, { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false }, { dataField: 'BOM_UOM', caption: this.$t('bom_uom'), allowEditing: false }, { dataField: 'UOM_CONVERT', caption: this.$t('kg_roll'), allowEditing: false }, { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'SOURCING_TYPE', caption: this.$t('sourcing_type'), allowEditing: false }, { dataField: 'ROOT_YN', caption: this.$t('root_yn'), allowEditing: false }]
      
      this.header11 = [{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'CUST_ITEM_CODE', caption: this.$t('cust_item_code'), allowEditing: false }, { dataField: 'CUST_ITEM_NAME', caption: this.$t('cust_item_name'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'CHILD_UOM', caption: this.$t('uom'), allowEditing: false }, { dataField: 'LOT_QTY', caption: this.$t('lot_qty'), allowEditing: true, validationRules: [{ type: 'required' }], formatFloat: 5, summaryType: 'sum' }, { dataField: 'NEED_QTY', caption: this.$t('need_qty'), allowEditing: true, validationRules: [{ type: 'required' }], formatFloat: 5, summaryType: 'sum' }, { dataField: 'LOSS_RATE', caption: this.$t('loss_rate'), allowEditing: true, formatFloat: 5, summaryType: 'sum' }, { dataField: 'CONS_QTY', caption: this.$t('cons_qty'), allowEditing: true, formatFloat: 5, summaryType: 'sum', calculateCellValue: function (rowData) { var val = 0; val = rowData.NEED_QTY + (rowData.NEED_QTY * (rowData.LOSS_RATE === null ? 0 : rowData.LOSS_RATE)) / 100; rowData.CONS_QTY = val; return val; } }, { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true }, { dataField: 'CHILD_MAIN_YN', caption: this.$t('main'), allowEditing: true, dataType: 'checkbox' }]
      
      this.header12 = [{ dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false }, { dataField: 'P_ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'P_ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'ITEM_CODE', caption: this.$t('semi_mat_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('semi_mat_name'), allowEditing: false }, { dataField: 'UOM', caption: this.$t('child_uom'), allowEditing: false }, { dataField: 'LOT_QTY', caption: this.$t('lot_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'NEED_QTY', caption: this.$t('need_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'LOSS_RATE', caption: this.$t('loss_rate'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'CONS_QTY', caption: this.$t('cons_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }]
      
      this.header13 = [ { dataField: 'PROCESS_NAME', caption: this.$t('process_name'), allowEditing: false }, { dataField: 'WP_SEQ', caption: this.$t('seq'), allowEditing: false }, { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false } ]
      
      this.header14 = [{ dataField: 'TLG_PB_WORK_PROCESS_PK', caption: this.$t('process'), allowEditing: true, lookup: { dataSource: this.itemWorkProcess, displayExpr: 'WP_NAME', valueExpr: 'PK' } }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'BEGIN_QTY', caption: this.$t('begin_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'WI_IN_QTY', caption: this.$t('wi_in_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'PRO_QTY', caption: this.$t('pro_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'END_QTY', caption: this.$t('end_qty'), allowEditing: false, formatFloat: 2, summaryType: 'sum' }, { dataField: 'INPUT_END_QTY', caption: this.$t('input_end_qty'), allowEditing: true, formatFloat: 2, summaryType: 'sum' }]
      
      this.header15 = [{ dataField: 'TLG_PB_WORK_PROCESS_PK', caption: this.$t('process'), allowEditing: true, lookup: { dataSource: this.itemWorkProcess, displayExpr: 'WP_NAME', valueExpr: 'PK' } }, { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false }, { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false }, { dataField: 'WH_NAME', caption: this.$t('warehouse'), allowEditing: false }, { dataField: 'BEGIN_QTY', caption: this.$t('begin_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'IN_QTY', caption: this.$t('in_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'INPUT_END_QTY', caption: this.$t('input_end_qty'), allowEditing: false, formatFloat: 5, summaryType: 'sum' }, { dataField: 'OUT_QTY', caption: this.$t('out_qty'), allowEditing: true, formatFloat: 5, summaryType: 'sum' }]
      
      this.header16 = []
    },
    onSaveInputWip(pos) {
      switch (pos) {
        case "1":
          this.$refs.grdInputEnd.saveData();
          break;
      }
    },
    onSearchINPUTWIP(pos) {
      switch (pos) {
        case "1":
          this.$refs.grdInputEnd.loadData();
          break;
      }
    },
    onDel_ENDWIP(pos) {
      switch (pos) {
        case "1":
          setTimeout(() => {
            this.$refs.confirm_del_end_wip.showConfirm(this.$t("do_you_want_to_delete_data"), "warning");
          }, 200);
          break;
      }
    },
    onSaveEndWip(pos) {
      switch (pos) {
        case "1":
          this.$refs.grdWIPEND.saveData();
          break;
      }
    },

    onLoadInputWip(pos) {
      switch (pos) {
        case "1":
          let load_process_end = this.onCallProcess("LG_PRO_4070080_INPUT_WIP", [this.modelINPUTWIP.P_TLG_PB_WORK_PROCESS_PK, this.modelINPUTWIP.P_MAT_ITEM, this.modelINPUTWIP.P_TLG_IN_WAREHOUSE_PK, this.modelINPUTWIP.P_TCO_COMPANY_PK, this.modelINPUTWIP.P_MONTH, this.modelINPUTWIP.P_FACTORY_PK]);
          if (load_process_end) {
            this.$refs.grdInputEnd.loadData();
          }
          break;
      }
    },

    onLoadEndWip(pos) {
      switch (pos) {
        case "1":
          let load_process_end = this.onCallProcess("LG_PRO_4070080_END", [this.modelENDWIP.P_MONTH, this.modelENDWIP.P_TCO_COMPANY_PK, this.modelENDWIP.P_PERIOD_YN]);
          if (load_process_end) {
            this.$refs.grdWIPEND.loadData();
          }
          break;
      }
    },
    onAdd_ENDWIP() {
      this.$refs.grdWIPEND.addRow();
    },
    onSearchENDWIP(pos) {
      switch (pos) {
        case "1":
          this.$refs.grdWIPEND.loadData();
          break;
      }
    },
    onOpenEndWip() {
      this.dialog_end_wip = true;
    },
    cellDblClickWP(e) {
      this.dialog_wp = false;
      this.$refs.grdBOM_T1_G1.setCellValue( "PK", e.data.PK, this.UNIQUEID_BOM, "UNIQUEID" );
      this.$refs.grdBOM_T1_G1.setCellValue( "WP_NAME", e.data.WP_NAME, this.UNIQUEID_BOM, "UNIQUEID" );
      this.$refs.grdBOM_T1_G2.setValueColumn( "TLG_PB_WORK_PROCESS_PK", e.data.PK );
    },
    onSearchProcess() {
      this.$refs.grdWP.loadData();
    },
    cellDblClickBOM(e) {
      this.dialog_wp = true;
      this.UNIQUEID_BOM = e.data.UNIQUEID;
    },
    onGetFreeItem() {
      this.$refs.refFreeItemDialog.dialogIsShow = true;
    },
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          this.$refs.grdBOM_T1_G2.addRowStruct({
            PARENT_PK: this.modelSearchBOM.P_PARENT_PK_T2,
            CHILD_PK: item.TLG_IT_ITEM_PK,
            ITEM_CODE: item.ITEM_CODE,
            ITEM_NAME: item.ITEM_NAME,
            CHILD_UOM: item.UOM,
            LOT_QTY: 1
          });
        });
      }
    },
    onDelBOM(pos) {
      switch (pos) {
        case "2":
          setTimeout(() => {
            this.$refs.confirm_del_BOM.showConfirm(this.$t("do_you_want_to_delete_data"), "warning");
          }, 200);
          break;
      }
    },
    onSaveBOM(pos) {
      switch (pos) {
        case "2":
          setTimeout(() => {
            this.$refs.grdBOM_T1_G2.saveData();
          }, 200);
          break;
      }
    },
    cellClickGridBOM(e) {
      this.modelSearchBOM.P_PARENT_PK_T2 = e.data.ITEM_PK;
      this.modelSearchBOM.SOURCING_TYPE = e.data.SOURCING_TYPE;
      this.modelSearchBOM.APPLY_FROM = e.data.APPLY_FROM;
      this.modelSearchBOM.APPLY_TO = e.data.APPLY_TO;
      this.modelSearchBOM.BOM_UOM = e.data.BOM_UOM;
      this.modelSearchBOM.TLG_PB_WORK_PROCESS_PK = e.data.PK;
      this.onSearchBOM("2");
    },

    onSearchBOM(pos) {
      switch (pos) {
        case "1":
          setTimeout(() => {
            this.$refs.grdBOM_T1_G1.loadData();
          }, 200);
          break;
        case "2":
          setTimeout(() => {
            this.$refs.grdBOM_T1_G2.loadData();
          }, 200);
          break;
        case "3":
          setTimeout(() => {
            this.$refs.grdBOMCK.loadData();
          }, 200);
          break;
      }
    },

    onOpenBOM() {
      this.dialog_bom = true;
    },
    async onSetHeader() {
      let dataHeader = await this.onCallProcess("LG_SEL_4070080_T5_G1", [ this.modelSearchTab1.P_MASTER_PK, this.modelSearchTab1.P_TLG_PB_WORK_PROCESS_PK, "1" ]);
      let headerobj = [];
      let i = 0;
      if (dataHeader) {
        dataHeader.forEach(function (item) {
          if (i != 0) {
            return;
          }
          i++;
          headerobj.push({ dataField: "CODE", caption: item.CODE, allowEditing: false });
          headerobj.push({ dataField: "ITEM", caption: item.ITEM, allowEditing: false });
          headerobj.push({ dataField: "FORMULA", caption: item.FORMULA, allowEditing: false });
          headerobj.push({ dataField: "UOM", caption: item.UOM, allowEditing: false });
          if (item.QTY1 != null) { headerobj.push({ dataField: "QTY1", caption: item.QTY1, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY2 != null) { headerobj.push({ dataField: "QTY2", caption: item.QTY2, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY3 != null) { headerobj.push({ dataField: "QTY3", caption: item.QTY3, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY4 != null) { headerobj.push({ dataField: "QTY4", caption: item.QTY4, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY5 != null) { headerobj.push({ dataField: "QTY5", caption: item.QTY5, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY6 != null) { headerobj.push({ dataField: "QTY6", caption: item.QTY6, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY7 != null) { headerobj.push({ dataField: "QTY7", caption: item.QTY7, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY8 != null) { headerobj.push({ dataField: "QTY8", caption: item.QTY8, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY9 != null) { headerobj.push({ dataField: "QTY9", caption: item.QTY9, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY10 != null) { headerobj.push({ dataField: "QTY10", caption: item.QTY10, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY11 != null) { headerobj.push({ dataField: "QTY11", caption: item.QTY11, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY12 != null) { headerobj.push({ dataField: "QTY12", caption: item.QTY12, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY13 != null) { headerobj.push({ dataField: "QTY13", caption: item.QTY13, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY14 != null) { headerobj.push({ dataField: "QTY14", caption: item.QTY14, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY15 != null) { headerobj.push({ dataField: "QTY15", caption: item.QTY15, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY16 != null) { headerobj.push({ dataField: "QTY16", caption: item.QTY16, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY17 != null) { headerobj.push({ dataField: "QTY17", caption: item.QTY17, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY18 != null) { headerobj.push({ dataField: "QTY18", caption: item.QTY18, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY19 != null) { headerobj.push({ dataField: "QTY19", caption: item.QTY19, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
          if (item.QTY20 != null) { headerobj.push({ dataField: "QTY20", caption: item.QTY20, allowEditing: false, formatFloat: 5, summaryType: 'sum' }); }
        });
      }
      this.header_t5 = headerobj;
      this.$refs.grdTab5.reRender();
    },
    onMapping(pos) {},
    async onUpdMaster() {
      const dso = {
        type: "control",
        selpro: "LG_SEL_4070080_MASTER",
        para: [this.modelSearchTab1.P_MASTER_PK],
        data: this.dataMaster
      };
      let rows = await this._dsoCall(dso, "select", false);
      if (rows) {
        this.dataMaster = {
          ...rows
        };
      }
    },

    onGetSTBOM() {
      let result = this.onCallProcess("LG_PRO_4070080_BOM", [
        this.modelSearchBOM.P_MONTH
      ]);
      if (result) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.onSearchBOM('1');
        this.modelSearchBOM.P_PARENT_PK_T2 = null;
        this.onSearchBOM("2");
      }
    },

    async onCallProcess(p_procedure, p_param = []) {
      const dso = {
        type: "process",
        updpro: p_procedure,
        para: p_param
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result) {
        return result;
      } else {
        return [];
      }
    },

    async onSave() {
      switch (this.idTab) {
        case 1:
          const save_data4 = await this.$refs.grdTab2.saveData();
          break;
      }
    },
    cellClickGrid1(e) {
      this.modelSearchTab1.P_MASTER_PK = e.data.PK;
      this.onUpdMaster();
    },
    async onSearchData() {
      try {
        if (this.dataMaster.PK == "") {
          return;
        }
        switch (this.idTab) {
          case 0:
            const load_data2 = await this.$refs.grdTab1_G1.loadData();
            const load_data3 = await this.$refs.grdTab1_G2.loadData();
            break;
          case 1:
            const load_data42 = await this.$refs.grdTab2.loadData();
            break;
          case 2:
            const load_data5 = await this.$refs.grdTab3.loadData();
            break;
          case 3:
            const load_data6 = await this.$refs.grdTab4.loadData();
            break;
          case 4:
            const load_data7 = await this.$refs.grdTab5.loadData();
            const setHeader = await this.onSetHeader();
            const load_data8 = await this.$refs.grdTab6.loadData();
            break;
          case 5:
            const load_data9 = await this.$refs.grdTab7.loadData();
            break;
          case 6:
            const load_data10 = await this.$refs.grdTab8.loadData();
            break;
        }
      } catch (e) {
        console.log(e);
      }
    },
    async InnitList() {
      const promises = [this.getCompany(), this.getCloseDate()];
      this.itemInputType = await this.getDataList("LG_SEL_4070080_COMMON", [
        "LGPC1304"
      ]);
      this.itemGroup = await this.getDataList("LG_SEL_4070080_GROUP_ITEM", [
        this.user.PK,
        this.user.PR_LEVEL,
        null,
        null,
        null
      ]);

      this.itemWProcess = await this.getDataList("LG_SEL_4070080_WPROCESS");

      this.itemWorkProcess2 = await this.getDataList(
        "LG_SEL_4070080_WORK_PROCESS"
      );

      this.itemWorkProcess = await this.getDataList(
        "LG_SEL_4070080_WORK_PROCESS"
      );

      this.itemWarehouse = await this.getDataList(
        "LG_SEL_4070080_INPUT_WIP_WH"
      );
      this.itemWarehouse.push({ PK: '', WH_NAME: 'ALL' });

      await Promise.all(promises);
      this.itemWorkProcess.shift();
      this.modelLoad.P_TCO_COMPANY_PK = this.itemCompany_P[0].PK;
      this.modelENDWIP.P_TCO_COMPANY_PK = this.itemCompany_P[0].PK;
      this.modelINPUTWIP.P_TCO_COMPANY_PK = this.itemCompany_P[0].PK;

      this.modelSearch.P_FROM_MONTH = moment().format("YYYY") + "" + "01";
      this.modelSearch.P_COMPANY_PK = this.itemCompanyS[0].PK;

      this.modelLoad.P_CHARGER_PK = this.user.PK;
      this.modelLoad.P_CHARGER_NAME = this.user.USER_NAME;
      this.itemPeriod = [{ CODE: "Y", NAME: this.$t("yes") }, { CODE: "N", NAME: this.$t("no") } ];
      this.modelENDWIP.P_PERIOD_YN = "Y";
    },

    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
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
        selpro: "LG_SEL_4070080_FACTORY",
        para: [company_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemFactoryP = result;
        this.itemFactoryS = result;

        if (this.itemFactoryP.length != 0) {
          this.lstFactoryP = this.itemFactoryP[0].PK;
        }
      } else {
        this.itemFactoryP = [];
        this.itemFactoryS = [];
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
        this.itemWorkProcess.unshift({ PK: "", WP_NAME: this.$t("select_all", "common") });
      } else {
        this.itemWorkProcess = [];
      }
    },

    async onAllocate() {
      let load = await this.onCallProcess("LG_PRO_4070080_ALLOCATE", [
        this.modelLoad.P_MONTH,
        this.modelLoad.P_TCO_COMPANY_PK,
        this.modelLoad.P_FACTORY_PK
      ]);
      if (load) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.onSearchLeft();
        return;
      }
    },

    async onLoad() {
      let load = await this.onCallProcess("LG_PRO_4070080_LOAD", [
        this.modelLoad.P_MONTH,
        this.modelLoad.P_TCO_COMPANY_PK,
        this.modelLoad.P_FACTORY_PK,
        this.modelLoad.P_CHARGER_PK,
        this.modelLoad.P_CHARGER_NAME
      ]);
      if (load) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.onSearchLeft();
        return;
      }
    },

    async onConfirm() {
      let load = await this.onCallProcess("LG_PRO_4070080_CONFIRM", [
        this.dataMaster.PK
      ]);
      if (load) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.onSearchLeft();
        return;
      }
    },

    async onUnConfirm() {
      let load = await this.onCallProcess("LG_PRO_4070080_UNCONFIRM", [
        this.dataMaster.PK
      ]);
      if (load) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.onSearchLeft();
        return;
      }
    },

    async onRelease() {
      let load = await this.onCallProcess("LG_PRO_4070080_RELEASE", [
        this.dataMaster.PK
      ]);
      if (load) {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.modelSearchTab1.P_MASTER_PK = 0;
        this.onUpdMaster();
        this.onSearchLeft();
        return;
      }
    },

    async onSearchLeft() {

      this.$refs.grdLeft.loadData();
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

    async getDatagrid_tab3(p_tlg_pr_daily_master_pk, p_work_process_pk) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070010_GRID_TAB3",
        para: [p_tlg_pr_daily_master_pk, p_work_process_pk]
      };
      this.dataList_tab3_dt = await this._dsoCall(dso, "select", false);

      let old_group_mat = "";
      let color = ["#f0ffff", "#c6e2ff"];
      let step = 0;
      let color_row = color[step];
      this.dataList_tab3_dt.forEach(element => {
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
            if (prop != "CODE" && prop != "ITEM" && prop != "FORMULA" && prop != "UOM") {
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
      if (e.rowType == "data") {
        e.component.refresh(true);
      }
    },

    rowPreparedD_tab1(e) {
      if (e.rowType == "group") {
        e.rowElement.style.backgroundColor = "#DCDCDC";
        e.rowElement.style.fontWeight = "Bold";
      }
      if (e.rowType == "data") {
        e.component.refresh(true);
      }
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
      if (e.rowType == "data") {
        e.component.refresh(true);
      }
    },

    rowPreparedD_tab4(e) {
      if (e.rowType == "data") {
        e.component.refresh(true);
      }
    },

    OncellPrepared_tab3(e) {
      if (e.hasOwnProperty("data")) {
        if (e.column.dataField == "GAP_QTY") {
          if (Number(e.data.GAP_QTY) < 0) {
            e.cellElement.style.backgroundColor = "Red";
          }
        }
        if (e.column.dataField == "PRO_ITEM_CODE" || e.column.dataField == "MAT_ITEM_CODE" || e.column.dataField == "ST_MAT_CONS_QTY" || e.column.dataField == "TOTAL_MAT_CONS_QTY") {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_grid_tab4(e) {
      if (e.hasOwnProperty("data")) {
        if (e.column.dataField == "ITEM_CODE" || e.column.dataField == "YIELD") {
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
        if (e.column.dataField == "ITEM_CODE" || e.column.dataField == "DAILY_IN_QTY" || e.column.dataField == "ST_MAT_CONS_QTY" || e.column.dataField == "END_QTY") {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_grid_master_tab1(e) {
      if (e.rowType == "data") {
        if (e.column.dataField == "ITEM_CODE" || e.column.dataField == "GOOD_QTY" || e.column.dataField == "NG_QTY" || e.column.dataField == "TOTAL_QTY") {
          e.cellElement.style.fontWeight = "Bold";
        }
      }
    },

    OncellPrepared_grid_detail_tab1(e) {
      if (e.rowType == "data") {
        if (e.column.dataField == "ITEM_CODE" || e.column.dataField == "TOTAL_PROD_QTY" || e.column.dataField == "PROD_QTY" || e.column.dataField == "NG_QTY") {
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
      const promises = [
        this.getDataGridMaster_tab1(p_tlg_pr_daily_master_pk, "", "", this.dataMaster.TLG_PB_WORK_PROCESS_PK),
        this.getDataDetail_tab1(p_tlg_pr_daily_master_pk, "", "", this.dataMaster.TLG_PB_WORK_PROCESS_PK),
        this.getDatagrid_tab3(p_tlg_pr_daily_master_pk, this.dataMaster.TLG_PB_WORK_PROCESS_PK),
        this.getDatagrid_tab2(p_tlg_pr_daily_master_pk, this.dataMaster.TLG_PB_WORK_PROCESS_PK),
        this.getDatagrid_melt_infor(p_tlg_pr_daily_master_pk, this.dataMaster.TLG_PB_WORK_PROCESS_PK),
        this.getDatagrid_tab4(p_tlg_pr_daily_master_pk, this.dataMaster.TLG_PB_WORK_PROCESS_PK),
        this.getDatagrid_2_tab4(p_tlg_pr_daily_master_pk, this.dataMaster.TLG_PB_WORK_PROCESS_PK)
      ];
      await Promise.all(promises);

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

    OnRowPrepared(e) {
      e.component.refresh(true);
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
    }
  }
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input { color: red; }

.clsTabs { background-color: #5F9EA0; font-weight: bold; color: whitesmoke; }
</style>
