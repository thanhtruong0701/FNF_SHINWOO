<template>
  <v-card>
    <v-card-text>
      <v-row>
        <v-spacer></v-spacer>
        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
      </v-row>
      <v-row>
        <Col16Layout>
          <BaseDatePicker v-model="date_from" :label="$t('date_from')"></BaseDatePicker>
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker v-model="date_to" :label="$t('date_to')"></BaseDatePicker>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="rep_no" :label="$t('rep_no')"></BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="process" :label="$t('process')"></BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="asset" :label="$t('asset')"></BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="partner" :label="$t('partner')"></BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="line" :label="$t('line')"></BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseSelect :label="$t('status')" v-model="status" :lstData="lstStatus" item-text="NAME" item-value="CODE" :text_all="$t('-')" />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect :label="$t('pro_type')" v-model="pro_type" :lstData="lstProType" item-text="NAME" item-value="CODE" :text_all="$t('-')" />
        </Col16Layout>
      </v-row>
      <v-row :disabled="isProcessing">
        <v-col>
          <DataGridView
            ref="grdMaster"
            :header="[
                  {
                    dataField: 'REQ_NO',
                    caption: $t('req_no'),
                  },
                  {
                    dataField: 'REQ_DATE',
                    caption: $t('req_date'),
                    dataType: 'date'
                  },
                  {
                    dataField: 'STATUS',
                    caption: $t('status'),
                  },
                  {
                    dataField: 'ASSET_NAME',
                    caption: $t('asset'),
                  },
                  {
                    dataField: 'UOM',
                    caption: $t('uom'),
                  },
                  {
                    dataField: 'PROCESS_TYPE_NM',
                    caption: $t('process_type'),
                  },
                  {
                    dataField: 'PROCESS_NM',
                    caption: $t('process_name'),
                  },
                  {
                    dataField: 'REQ_TYPE',
                    caption: $t('req_type'),
                  },
                  {
                    dataField: 'REQ_DESCRIPTION',
                    caption: $t('req_decsiption'),
                  },
                  {
                    dataField: 'MA_DATE',
                    caption: $t('ma.date'),
                    dataType: 'date'
                  },
                  {
                    dataField: 'MA_RESULT',
                    caption: $t('ma_result'),
                  },
                  {
                    dataField: 'MA_AMOUNT',
                    caption: $t('ma_amount'),
                  },

                  {
                    dataField: 'CHARGER_NAME',
                    caption: $t('charger'),
                  },
                  {
                    dataField: 'PARTNER_NAME',
                    caption: $t('partner'),
                  },
                  
                ]"
            sel_procedure="lg_sel_96110060_1_NOCACHE"
            :filter_paras="[date_from,date_to,rep_no,process,status,asset,partner,line,pro_type]"
            :per_height="70"
            :gridGroupPanel="true"
            @is_process="isProcessing = $event"
          />
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";

export default {
  layout: "default",
  middleware: "user",
  components: {
    Col16Layout,
    Col26Layout,
    Col36Layout,
  },
  data: () => ({
    date_from: null,
    date_to: null,
    rep_no: null,
    process: null,
    asset: null,
    partner: null,
    line: null,
    status: null,
    pro_type: null,

    lstStatus: [],
    lstProType: [],
  }),
  mounted() {
    this.loadDataInfo();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    async loadDataInfo() {
      //load info
      this.loadListUOM();
      this.getListCodes();
      this.loadInfo = true;
    },

    async loadListUOM() {
      // this.isProcessing = true;
      // let param = [this.fCompanyPK];
      // const dso = {
      //   type: "grid",
      //   selpro: "LG_SEL_961100201_UOM",
      //   para: param,
      // };
      // this.lstProType = await this._dsoCall(dso, "select", false);
      // this.isProcessing = false;
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["SLIP_A_STT", "LGPC1150"],
        this.user.TCO_COMPANY_PK
      );

      this.lstStatus = lstCommoncode[0];
      this.lstProType = lstCommoncode[1];
    },
  },
};
</script>

<style>
</style>