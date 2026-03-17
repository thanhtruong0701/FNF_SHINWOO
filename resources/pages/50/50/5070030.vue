// form 5070030
<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row dense>
      <v-col>
        <v-row dense>
          <v-col md="2">
            <BaseSelect
              :label="$t('company')"
              v-model="itemCompany"
              :lstData="lstCompany"
              item-text="NM"
              item-value="PK"
            />
          </v-col>
          <v-col md="2">
            <BaseDatePicker v-model="fromDate" :label="$t('from_dt')" start />
          </v-col>
          &nbsp;~&nbsp;
          <v-col md="2">
            <BaseDatePicker v-model="toDate" :label="$t('to_dt')" end />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('w_h')"
              v-model="itemWH"
              :lstData="lstWH"
              item-text="WH_NAME"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="1">
            <BaseSelect
              :label="$t('status')"
              v-model="itemStatus"
              :lstData="lstStatus"
              item-text="NAME"
              item-value="VAL"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('search')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            column-resizing-mode="widget"
            ref="grdView"
            :headertype="1"
            :multiselect="true"
            :height="limitHeightGrd"
            :header="headerGrdView"
            sel_procedure="LG_SEL_5070030_1_NOCACHE"
            :filter_paras="[
              this.fromDate,
              this.toDate,
              this.itemWH,
              this.itemStatus,
              this.itemCompany,
              this.user.PK,
            ]"
          >
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    itemCompany: "",
    lstCompany: [],
    fromDate: "",
    toDate: "",
    itemWH: "",
    lstWH: [],
    itemStatus: "",
    lstStatus: [
      {
        NAME: "APPROVED",
        VAL: 1,
      },
      {
        NAME: "CANCEL",
        VAL: 2,
      },
      {
        NAME: "LOAD ENDING",
        VAL: 3,
      },
      {
        NAME: "RELEASE",
        VAL: 4,
      },
    ],
    headerGrdView: [],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    fromDate(val) {
      this.$refs.grdView.loadData();
    },
    toDate(val) {
      this.$refs.grdView.loadData();
    },
    itemWH() {
      this.$refs.grdView.loadData();
    },
    itemStatus() {
      this.$refs.grdView.loadData();
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.83;
      }
    },
  },

  methods: {
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
      }
    },
    async getDataList() {
      this.lstCompany = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070020_COMPANY",
          para: [this.user.PK],
        },
        "select",
        false
      );
      this.lstWH = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070020_WH",
          para: ["", this.user.PK, "CLOSE_WH", "", this.itemCompany],
        },
        "select",
        false
      );
    },
    initHeader() {
      // dataType: "date",
      this.headerGrdView = [
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PK",
          caption: this.$t("pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "TLG_IN_WAREHOUSE_PK",
          caption: this.$t("tlg_in_warehouse_pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "WH_ID",
          caption: this.$t("wh_id"),
          width: 100,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "WH_NAME",
          caption: this.$t("wh_name"),
          width: 350,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "STOCK_DATE",
          caption: this.$t("stock_date"),
          width: 120,
          dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 700,
          allowEditing: false,
          visible: true,
        },
      ];
    },
  },
};
</script>

<style>
</style>
