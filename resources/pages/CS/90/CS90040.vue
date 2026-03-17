<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <BaseTabs>
      <BaseTab :name="$t('inf_sending')">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
              <v-row class="pt-1" align="center" justify="space-between">
                <v-col md="2" class="pt-2">
                  <v-select
                    v-model="tab01.P_SEARCH_TYPE"
                    :label="$t('search_type')"
                    :items="dataList.lstSearchType"
                    item-value="PK"
                    item-text="TEXT"
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('interface_date_from')"
                    v-model="tab01.P_INF_DATE_FROM"
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('interface_date_to')"
                    v-model="tab01.P_INF_DATE_TO"
                  />
                </v-col>

                <v-col md="2" class="pt-2">
                  <BaseInput :label="$t('search_no')" v-model="tab01.P_RO_NO" @keyPressEnter="onClickButton('btnSearch01')" />
                </v-col>
                <v-col md="2" class="pt-1">
                  <BaseInput
                    :label="$t('item')"
                    v-model="tab01.P_ITEM_SEARCH"
                    @keyPressEnter="onClickButton('btnSearch01')" 
                  />
                </v-col>

                <v-col md="1" class="pt-0">
                  <i style="color: red"
                    >{{ $t("rows") }} : {{ this.returnRows1 }}
                  </i>
                </v-col>
                <v-col
                  md="1"
                  class="pt-0"
                  align="right"
                  justify="space-between"
                >
                  <v-row justify="end" class="mr-1">
                    <BaseButton
                      icon_type="search"
                      :btn_text="$t('search')"
                      :disabled="isProcessing"
                      @onclick="onClickButton('btnSearch01')"
                    />
                    <BaseButton
                      icon_type="print"
                      :btn_text="$t('print')"
                      :disabled="isProcessing"
                      @onclick="onReport"
                      v-show="false"
                    />
                  </v-row>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pa-0">
          <v-col cols="12" class="pt-0">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetail01"
              sel_procedure="CW_SEL_CS90040_1_NOCACHE"
              upd_procedure=""
              @setDataSource="onAfterLoad('1')"
              select_mode="MultipleHideBox"
              :auto_load="false"
              :max_height="limitHeight"
              :filter_paras="[
                this.tab01.P_SEARCH_TYPE,
                this.tab01.P_RO_NO,
                this.tab01.P_INF_DATE_FROM,
                this.tab01.P_INF_DATE_TO,
                this.tab01.P_ITEM_SEARCH,
              ]"
              :update_paras="['PK']"
              :header="[
                {
                  dataField: 'INF_DATE',
                  caption: this.$t('inf_date'),
                  allowEditing: false,
                  dataType: 'date',
                },
                {
                  dataField: 'RO_NO',
                  caption: this.$t('ro_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'RI_NO',
                  caption: this.$t('ri_di_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'ITEM_CODE',
                  caption: this.$t('item_code'),
                  allowEditing: false,
                },
                {
                  dataField: 'ITEM_NAME',
                  caption: this.$t('item_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'WEIGHT_UNIT',
                  caption: this.$t('w_count'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM1,
                },
                {
                  dataField: 'IN_QTY',
                  caption: this.$t('p_count'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'TOTAL_WEIGHT',
                  caption: this.$t('qty_kg'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM3,
                  summaryType: 'sum',
                },
                {
                  dataField: 'PLT_NO',
                  caption: this.$t('pallet_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'LOT_NO',
                  caption: this.$t('lot_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'SEQ',
                  caption: this.$t('seq'),
                  allowEditing: false,
                },
                {
                  dataField: 'TABLE_NAME',
                  caption: this.$t('table_name'),
                  allowEditing: false,
                  visible: false,
                },
                {
                  dataField: 'TABLE_PK',
                  caption: this.$t('table_pk'),
                  allowEditing: false,
                  visible: false,
                },
                {
                  dataField: 'RESULT',
                  caption: this.$t('result'),
                  allowEditing: false,
                },
                {
                  dataField: 'IFDIV',
                  caption: this.$t('ifdiv'),
                  allowEditing: false,
                },
              ]"
            />
          </v-col>
        </v-row>
      </BaseTab>
      <BaseTab :name="$t('inf_receiving')">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
              <v-row class="pt-1" align="center" justify="space-between">
                <v-col md="1" class="pt-2">
                  <BaseSelect
                    :label="$t('search_type')"
                    v-model="tab02.P_SEARCH_TYPE"
                    :lstData="dataList.lstSearchType"
                    item-value="PK"
                    item-text="TEXT"
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('interface_date_from')"
                    v-model="tab02.P_INF_DATE_FROM"
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('interface_date_to')"
                    v-model="tab02.P_INF_DATE_TO"
                  />
                </v-col>

                <v-col md="2" class="pt-2">
                  <BaseInput :label="$t('search_no')" v-model="tab02.P_RO_NO" @keyPressEnter="onClickButton('btnSearch02')" />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseInput
                    :label="$t('item')"
                    v-model="tab02.P_ITEM_SEARCH"
                    @keyPressEnter="onClickButton('btnSearch02')" 
                  />
                </v-col>
                <v-col md="1" class="pt-2">
                  <BaseSelect
                    :label="$t('sync_yn')"
                    v-model="tab02.P_SYNC_YN"
                    :lstData="dataList.lstSyncYN"
                    item-value="PK"
                    item-text="TEXT"
                  />
                </v-col>
                <v-col md="1" class="pt-0">
                  <i style="color: red"
                    >{{ $t("rows") }} : {{ this.returnRows2 }}
                  </i>
                </v-col>
                <v-col
                  md="1"
                  class="pt-0"
                  align="right"
                  justify="space-between"
                >
                  <v-row justify="end" class="mr-1">
                    <BaseButton
                      icon_type="search"
                      :btn_text="$t('search')"
                      :disabled="isProcessing"
                      @onclick="onClickButton('btnSearch02')"
                    />
                    <BaseButton
                      icon_type="print"
                      :btn_text="$t('print')"
                      :disabled="isProcessing"
                      @onclick="onReport"
                      v-show="false"
                    />
                  </v-row>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pa-0">
          <v-col cols="12" class="pt-0">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetail02"
              sel_procedure="CW_SEL_CS90040_2_NOCACHE"
              upd_procedure=""
              @setDataSource="onAfterLoad('2')"
              select_mode="MultipleHideBox"
              :auto_load="false"
              :max_height="limitHeight"
              :filter_paras="[
                this.tab02.P_SEARCH_TYPE,
                this.tab02.P_RO_NO,
                this.tab02.P_INF_DATE_FROM,
                this.tab02.P_INF_DATE_TO,
                this.tab02.P_ITEM_SEARCH,
                this.tab02.P_SYNC_YN,
              ]"
              :update_paras="['PK']"
              :header="[
                {
                  dataField: 'INF_DATE',
                  caption: this.$t('inf_date'),
                  allowEditing: false,
                  dataType: 'date',
                },
                {
                  dataField: 'RO_NO',
                  caption: this.$t('ro_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'RI_NO',
                  caption: this.$t('ri_di_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'ITEM_CODE',
                  caption: this.$t('item_code'),
                  allowEditing: false,
                },
                {
                  dataField: 'ITEM_NAME',
                  caption: this.$t('item_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'WEIGHT_UNIT',
                  caption: this.$t('w_count'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM1,
                },
                {
                  dataField: 'INQTY',
                  caption: this.$t('p_count'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'TOTAL_WEIGHT',
                  caption: this.$t('qty_kg'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM3,
                  summaryType: 'sum',
                },
                {
                  dataField: 'PLT_NO',
                  caption: this.$t('pallet_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'S_PLT_NO',
                  caption: this.$t('send_pallet_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'LOT_NO',
                  caption: this.$t('lot_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'RACKNO',
                  caption: this.$t('rack_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'SEQ',
                  caption: this.$t('seq'),
                  allowEditing: false,
                },
                {
                  dataField: 'RESULT_INF',
                  caption: this.$t('result_inf'),
                  allowEditing: false,
                },
                {
                  dataField: 'SYNC_YN',
                  caption: this.$t('sync_yn'),
                  allowEditing: false,
                },
                {
                  dataField: 'TLG_RO_IN_REQ_M_PK',
                  caption: this.$t('req_m_pk'),
                  allowEditing: false,
                },
                {
                  dataField: 'ERROR_LOG',
                  caption: this.$t('error_log'),
                  allowEditing: false,
                },
              ]"
            />
          </v-col>
        </v-row>
      </BaseTab>
      <BaseTab :name="$t('summary_1')">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
              <v-row class="pt-1" align="center" justify="space-between">
                <v-col md="2" class="pt-2">
                  <v-select
                    v-model="tab03.P_SEARCH_TYPE"
                    :label="$t('form_type')"
                    :items="dataList.lstSearchType3"
                    item-value="PK"
                    item-text="TEXT"
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('slip_date_from')"
                    v-model="tab03.P_INF_DATE_FROM"
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('slip_date_to')"
                    v-model="tab03.P_INF_DATE_TO"
                  />
                </v-col>

                <v-col md="2" class="pt-2">
                  <BaseInput :label="$t('search_no')" v-model="tab03.P_RO_NO" @keyPressEnter="onClickButton('btnSearch03')" />
                </v-col>
                <v-col md="2" class="pt-2">
                  <v-select
                    v-model="tab03.P_AUTO_RESULT_YN"
                    :label="$t('auto_result_yn')"
                    :items="dataList.lstYesNo"
                    item-value="PK"
                    item-text="TEXT"
                    dense
                    hide-details
                  />
                </v-col>

                <v-col md="1" class="pt-0">
                  <i style="color: red"
                    >{{ $t("rows") }} : {{ this.returnRows3 }}
                  </i>
                </v-col>
                <v-col
                  md="1"
                  class="pt-0"
                  align="right"
                  justify="space-between"
                >
                  <v-row justify="end" class="mr-1">
                    <BaseButton
                      icon_type="search"
                      :btn_text="$t('search')"
                      :disabled="isProcessing"
                      @onclick="onClickButton('btnSearch03')"
                    />
                    <BaseButton
                      icon_type="print"
                      :btn_text="$t('print')"
                      :disabled="isProcessing"
                      @onclick="onReport"
                      v-show="false"
                    />
                  </v-row>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pa-0">
          <v-col cols="12" class="pt-0">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetail03"
              sel_procedure="CW_SEL_CS90040_3_NOCACHE"
              upd_procedure=""
              @setDataSource="onAfterLoad('3')"
              select_mode="MultipleHideBox"
              :auto_load="false"
              :max_height="limitHeight"
              :filter_paras="[
                this.tab03.P_SEARCH_TYPE,
                this.tab03.P_RO_NO,
                this.tab03.P_INF_DATE_FROM,
                this.tab03.P_INF_DATE_TO,
                this.tab03.P_AUTO_RESULT_YN,
              ]"
              :update_paras="['PK']"
              :header="[
                {
                  dataField: 'FORM_TYPE',
                  caption: this.$t('form_type'),
                  allowEditing: false,
                },
                {
                  dataField: 'RI_NO',
                  caption: this.$t('slip_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'SEND_ROWS',
                  caption: this.$t('send_rows'),
                  allowEditing: false,
                  formatFloat: 0,
                  summaryType: 'sum',
                },
                {
                  dataField: 'SEND_QTY',
                  caption: this.$t('send_qty'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'RECEIVE_ROWS',
                  caption: this.$t('receive_rows'),
                  allowEditing: false,
                  formatFloat: 0,
                  summaryType: 'sum',
                },
                {
                  dataField: 'RECEIVE_QTY',
                  caption: this.$t('receive_qty'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'GAP_QTY',
                  caption: this.$t('gap_qty'),
                  allowEditing: false,
                  formatFloat: this.cwCommonParam.CW_F_NUM2,
                  summaryType: 'sum',
                },
                {
                  dataField: 'GAP_YN',
                  caption: this.$t('gap_yn'),
                  allowEditing: false,
                },
                {
                  dataField: 'LATEST_IF',
                  caption: this.$t('latest_if'),
                  allowEditing: false,
                },
                {
                  dataField: 'AUTO_RESULT_YN',
                  caption: this.$t('auto_result_yn'),
                  allowEditing: false,
                },
                {
                  dataField: 'PK',
                  caption: this.$t('slip_pk'),
                  allowEditing: false,
                },
              ]"
            />
          </v-col>
        </v-row>
      </BaseTab>
      <BaseTab :name="$t('summary_2')">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
              <v-row class="pt-1" align="center" justify="space-between">
                <v-col md="2" class="pt-2">
                  <v-select
                    v-model="tab04.P_SEARCH_TYPE"
                    :label="$t('search_type')"
                    :items="dataList.lstSearchType4"
                    item-value="PK"
                    item-text="TEXT"
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('slip_date_from')"
                    v-model="tab04.P_INF_DATE_FROM"
                  />
                </v-col>
                <v-col md="2" class="pt-2">
                  <BaseDatePicker
                    :label="$t('slip_date_to')"
                    v-model="tab04.P_INF_DATE_TO"
                  />
                </v-col>

                <v-col md="2" class="pt-2">
                  <BaseInput :label="$t('search_no')" v-model="tab04.P_RO_NO" @keyPressEnter="onClickButton('btnSearch04')" />
                </v-col>
                <v-col md="2" class="pt-2"> </v-col>

                <v-col md="1" class="pt-0">
                  <i style="color: red"
                    >{{ $t("rows") }} : {{ this.returnRows4 }}
                  </i>
                </v-col>
                <v-col
                  md="1"
                  class="pt-0"
                  align="right"
                  justify="space-between"
                >
                  <v-row justify="end" class="mr-1">
                    <BaseButton
                      icon_type="search"
                      :btn_text="$t('search')"
                      :disabled="isProcessing"
                      @onclick="onClickButton('btnSearch04')"
                    />
                    <BaseButton
                      icon_type="print"
                      :btn_text="$t('print')"
                      :disabled="isProcessing"
                      @onclick="onReport"
                      v-show="false"
                    />
                  </v-row>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pa-0">
          <v-col cols="12" class="pt-0">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetail04"
              sel_procedure="CW_SEL_CS90040_4_NOCACHE"
              upd_procedure=""
              @setDataSource="onAfterLoad('4')"
              select_mode="MultipleHideBox"
              :auto_load="false"
              :max_height="limitHeight"
              :filter_paras="[
                this.tab04.P_SEARCH_TYPE,
                this.tab04.P_RO_NO,
                this.tab04.P_INF_DATE_FROM,
                this.tab04.P_INF_DATE_TO,
              ]"
              :update_paras="['PK']"
              :header="[
                {
                  dataField: 'SLIP_TYPE',
                  caption: this.$t('form_type'),
                  allowEditing: false,
                },
                {
                  dataField: 'RO_DO_NO',
                  caption: this.$t('ro_do_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'RI_DI_NO',
                  caption: this.$t('ri_di_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'RR_DR_NO',
                  caption: this.$t('ri_dr_no'),
                  allowEditing: false,
                },
                {
                  dataField: 'SLIP_DATE',
                  caption: this.$t('slip_date'),
                  allowEditing: false,
                },
                {
                  dataField: 'RECEIVE_DATE',
                  caption: this.$t('receive_date'),
                  allowEditing: false,
                },
                {
                  dataField: 'SLIP_STATUS',
                  caption: this.$t('slip_status'),
                  allowEditing: false,
                },
              ]"
            />
          </v-col>
        </v-row>
      </BaseTab>

      <!-- Quang trường làm tab wcs_di_status -->

      <BaseTab :name="$t('wcs_di_status')">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
              <v-row class="pt-1" align="left" justify="space-between">
                <v-col md="2">
                  <BaseInput
                    :label="$t('di_no')"
                    v-model="tab05.P_DI_NO"
                    @keyPressEnter="onClickButton('btnSearch05')"
                  />
                </v-col>
                <v-col md="2">
                  <BaseInput
                    :label="$t('ro_no')"
                    v-model="tab05.P_RO_NO"
                    @keyPressEnter="onClickButton('btnSearch05')"
                  />
                </v-col>
                <v-col md="2">
                  <BaseDatePicker
                    :label="$t('from_date')"
                    v-model="tab05.P_DI_DT_FR"
                    start
                  />
                </v-col>
                <v-col md="2">
                  <BaseDatePicker
                    :label="$t('to_date')"
                    v-model="tab05.P_DI_DT_TO"
                    end
                  />
                </v-col>
                <v-col md="2">
                  <BaseInput
                    :label="$t('item')"
                    v-model="tab05.P_ITEM_SEARCH"
                    @keyPressEnter="onClickButton('btnSearch05')"
                  />
                </v-col>
                <v-col md="2" cols="12" class="text-left">
                  <div class="d-flex justify-start">
                    <BaseButton
                      icon_type="search"
                      :btn_text="$t('search')"
                      :disabled="isProcessing"
                      @onclick="onClickButton('btnSearch05')"
                    />
                  </div>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pa-0">
          <v-col cols="12" class="pt-0">
            <BaseGridView
              ref="grdDetailWCS"
              :auto_load="false"
              sel_procedure="CW_SEL_CS90040_5_NOCACHE"
              :height="limitHeightWCS"
              :filter_paras="[
                this.tab05.P_DI_NO,
                this.tab05.P_DI_DT_FR,
                this.tab05.P_DI_DT_TO,
                this.tab05.P_RO_NO,
                this.tab05.P_ITEM_SEARCH,
              ]"
              column-resizing-mode="widget"
              :update_paras="['PK']"
              :header="grdHeaderWCS"
            />
          </v-col>
        </v-row>
      </BaseTab>
    </BaseTabs>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstSearchType: [],
      lstSearchType3: [],
      lstSearchType4: [],
      lstYesNo: [],
      lstSyncYN: [],
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0,
    returnRows2: 0,
    returnRows3: 0,
    returnRows4: 0,
    returnRows5: 0,
    tab01: {
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_SEARCH_TYPE: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
    },
    tab02: {
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_SEARCH_TYPE: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_SYNC_YN: "",
    },
    tab03: {
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_SEARCH_TYPE: "",
      P_RO_NO: "",
      P_AUTO_RESULT_YN: "N",
    },
    tab04: {
      P_INF_DATE_FROM: "",
      P_INF_DATE_TO: "",
      P_SEARCH_TYPE: "",
      P_RO_NO: "",
    },
    // Quang trường làm tab wcs_di_status
    tab05: {
      P_DI_NO: "",
      P_DI_DT_FR: "",
      P_DI_DT_TO: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
    },

    objClick: "",

    cellDblClickGrdDetail: {},
    grdHeaderWCS: [],
  }),
  created() {
    /*TODO: */
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstSearchType = [
      { PK: "RI", TEXT: this.$t("ri") },
      { PK: "DI", TEXT: this.$t("di") },
    ];
    this.tab01.P_SEARCH_TYPE = "RI";
    this.tab02.P_SEARCH_TYPE = "RI";

    this.dataList.lstSearchType3 = [
      { PK: "", TEXT: this.$t("all") },
      { PK: "RI", TEXT: this.$t("ri") },
      { PK: "DI", TEXT: this.$t("di") },
      { PK: "MOV1", TEXT: this.$t("mov_auto_man") },
      { PK: "MOV2", TEXT: this.$t("mov_man_auto") },
    ];
    this.tab03.P_SEARCH_TYPE = "";
    this.dataList.lstYesNo = [
      { PK: "", TEXT: this.$t("all") },
      { PK: "Y", TEXT: this.$t("yes") },
      { PK: "N", TEXT: this.$t("no") },
    ];
    this.tab03.P_AUTO_RESULT_YN = "Y";

    this.dataList.lstSearchType4 = [
      { PK: "", TEXT: this.$t("all") },
      { PK: "RI", TEXT: this.$t("ri") },
      { PK: "DI", TEXT: this.$t("di") },
    ];
    this.tab04.P_SEARCH_TYPE = "";

    this.dataList.lstSyncYN = [
      { PK: "", TEXT: this.$t("all") },
      { PK: "Y", TEXT: this.$t("yes") },
      { PK: "N", TEXT: this.$t("no") },
    ];
    this.tab02.P_SYNC_YN = "";
    this.createGrdHeaderWCS()
  },
  watch: {},
  mounted() {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.9;
    },
    limitHeightWCS() {
      return this.windowHeight * 0.8;
    },
    cwCommonParam() {
      return { ...this.$store.getters["auth/cwCommonParam"] };
    },
  },
  methods: {
    onAfterLoad(id) {
      switch (id) {
        case "1":
          this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
          break;
        case "2":
          this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
          break;
        case "3":
          this.returnRows3 = this.$refs.grdDetail03.getDataSource().length;
          break;
        case "4":
          this.returnRows4 = this.$refs.grdDetail04.getDataSource().length;
          break;

        // Quang trường làm tab wcs_di_status
        case "5":
          this.returnRows5 = this.$refs.grdDetailWCS.getDataSource().length;
          break;
      }
    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return;
      }
      switch (obj) {
        case "CUSTOMER01":
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();
          break;
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();
          break;
        case "btnSearch03":
          this.$refs.grdDetail03.loadData();
          break;
        case "btnSearch04":
          this.$refs.grdDetail04.loadData();
          break;
        case "btnSearch05":
          this.$refs.grdDetailWCS.loadData();
          break;
      }
    },

    async onReport() {
      if (!this._hasValue(this.tab01.P_CONSIGNOR_PK)) {
        this.showNotification(
          "danger",
          this.$t("please_select_one_consignor"),
          "",
          4000
        );
        return;
      }
      let p_param = [
        this.tab01.P_TCO_COMPANY_PK,
        this.tab01.P_TAC_ABPL_PK,
        this.tab01.P_TLG_IN_STORAGE_PK,
        this.tab01.P_LOCATION,
        this.tab01.P_CONSIGNOR,
        this.tab01.P_CONSIGNOR_PK,
        this.tab01.P_RO_NO,
        this.tab01.P_ITEM_SEARCH,
        this.tab01.P_PALLET_NO,
        this.tab01.P_STOCK_DATE_FROM,
        this.tab01.P_EXP_DATE_FR,
        this.tab01.P_EXP_DATE_TO,
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/80/rpt_CS80050_01.xlsx";
          report_name = "rpt_CS80050_01.xlsx";

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:K3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [this.tab01.P_TAC_ABPL_PK],
                }, //header
                {
                  range: "A6:K6",
                  proc: "CW_RPT_CS80050_01_1_NOCACHE",
                  params: [...p_param],
                }, //master
              ],
              insertRows: [
                {
                  startRow: 9,
                  proc: "CW_RPT_CS80050_01_2_NOCACHE",
                  params: [...p_param],
                  stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                },
              ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: { template: report_path, excel: JSON.stringify(excel) },
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },

    createGrdHeaderWCS() {
      const obj = [
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "DI_NO",
          caption: this.$t("di_no"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "DI_STATUS",
          caption: this.$t("di_status"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "DI_DATE",
          caption: this.$t("di_date"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "OUT_TYPE",
          caption: this.$t("out_type"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "RO_NO",
          caption: this.$t("ro_no"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "CUSTOMER",
          caption: this.$t("customer"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "CNT_NO",
          caption: this.$t("cnt_no"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "BL_NO",
          caption: this.$t("bl_no"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "GRADE",
          caption: this.$t("grade"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "EXPIRE_DATE",
          caption: this.$t("expire_date"),
          allowEditing: false,
          alignment: "left",
        },
        {
          dataField: "WEIGHT_UNIT",
          caption: this.$t("weight_unit"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "TOTAL_WEIGHT",
          caption: this.$t("total_weight"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "ORD_QTY",
          caption: this.$t("ord_qty"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "REQ_QTY",
          caption: this.$t("req_qty"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "RUN_QTY",
          caption: this.$t("run_qty"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "END_QTY",
          caption: this.$t("end_qty"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "RUN_PLT",
          caption: this.$t("run_plt"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "END_PLT",
          caption: this.$t("end_plt"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "GAP_QTY",
          caption: this.$t("gap_qty"),
          allowEditing: false,
          alignment: "right",
        },
        {
          dataField: "REMARK",
          caption: this.$t("remark"),
          allowEditing: false,
          alignment: "left",
        },
      ];
      this.grdHeaderWCS = obj;
    },
  },
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
