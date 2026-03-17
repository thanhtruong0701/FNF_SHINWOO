<template>
  <v-container fluid v-resize="onResize">
    <v-row no-gutters :disabled="isProcessing">
      <v-col :md="5" class="clsLeft pa-1">
        <v-card class="pa-2 pt-1">
          <v-row>
            <v-col md="4">
              <BaseInput
                :label="$t('dr_rr_slip_no')"
                v-model="txtSlipNo1"
                @keyPressEnter="onSearchTracking()"
              />
            </v-col>
            <v-col md="8">
              <div class="d-flex justify-end">
                <BaseButton
                  icon_type="search"
                  :btn_text="$t('tracking')"
                  :disabled="isProcessing"
                  @onclick="onSearchTracking()"
                />
                <BaseButton
                  icon_type="copy"
                  :btn_text="$t('view_tracking_history')"
                  :disabled="isProcessing"
                  @onclick="showDialogTrackingHis()"
                />
              </div>
            </v-col>
          </v-row>
          <v-row>
            <BaseGridView
              ref="dataGridView"
              :max_height="gridHeight"
              :header="headerGrid"
              sel_procedure="CW_SEL_CS80190_1_NOCACHE"
              :filter_paras="[this.txtSlipNo1]"
              @cellClick="onCellClick"
              :gridfilter="false"
              :headertype="1"
            />
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="7" class="clsRight pa-1">
        <v-card class="pa-2 pt-1">
          <v-card-title class="headline primary-gradient white--text py-2">
            <span>{{ $t("detail_tracking_slip_no") }}</span>
            <v-spacer></v-spacer>
          </v-card-title>
          <v-card-text class="pa-0">
            <v-container>
              <v-row dense align="start" justify="center">
                <BaseGridView
                  ref="dataGridViewChild"
                  :max_height="gridHeightDetail"
                  :header="headerGridChild"
                  sel_procedure="CW_SEL_CS80190_2_NOCACHE"
                  :filter_paras="[this.slipNoOfCell1]"
                  :gridfilter="false"
                  :headertype="1"
                />
              </v-row>
            </v-container>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- dialog view tracking slip no -->
    <BaseDialog v-model="showDetailDialog">
      <v-card light width="1200">
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("view_tracking_history") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="showDetailDialog = false"
            >mdi-close-thick</v-icon
          >
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row dense align="start" justify="center">
              <v-col :md="4" class="clsLeft pa-1">
                <v-card class="pa-2 pt-1">
                  <!-- input his -->
                  <v-row class="pt-3">
                    <v-col md="6">
                      <BaseInput
                        :label="$t('dr_rr_slip_no')"
                        v-model="txtSlipNo2"
                        @keyPressEnter="onSearchHis()"
                      />
                    </v-col>
                    <v-col md="6">
                      <div class="d-flex justify-end">
                        <BaseButton
                          icon_type="search"
                          :btn_text="$t('search')"
                          :disabled="isProcessing"
                          @onclick="onSearchHis()"
                        />
                      </div>
                    </v-col>
                  </v-row>
                  <v-row class="pt-3">
                    <v-col md="6">
                      <BaseDatePicker
                        null
                        v-model="selectedFromDate"
                        outlined
                        :label="$t('from_date')"
                        class="px-0"
                      >
                      </BaseDatePicker>
                    </v-col>
                    <v-col md="6">
                      <BaseDatePicker
                        null
                        v-model="selectedToDate"
                        outlined
                        :label="$t('to_date')"
                        class="px-0"
                      >
                      </BaseDatePicker>
                    </v-col>
                  </v-row>
                  <!-- grid his -->
                  <v-row class="pt-3">
                    <BaseGridView
                      ref="baseGridViewHis"
                      :max_height="heightGridHis"
                      :header="headerBaseGridViewHis"
                      sel_procedure="CW_SEL_CS80190_01_1_NOCACHE"
                      :filter_paras="[
                        this.txtSlipNo2,
                        this.selectedFromDate,
                        this.selectedToDate,
                      ]"
                      @cellClick="onCellClickGridHis"
                      :gridfilter="false"
                      :headertype="1"
                    />
                  </v-row>
                </v-card>
              </v-col>
              <v-col :md="8" class="clsRight pa-1">
                <v-card class="pa-2 pt-0">
                  <v-card-title
                    class="headline primary-gradient white--text py-2"
                  >
                    <span>{{ $t("detail_history_tracking_slip_no") }}</span>
                    <v-spacer></v-spacer>
                  </v-card-title>
                  <v-card-text class="pa-0">
                    <v-container>
                      <v-row dense align="start" justify="center">
                        <!-- grid detail his -->
                        <BaseGridView
                          ref="baseGridViewHisDetail"
                          :max_height="heightGridHisDetail"
                          :header="headerBaseGridViewHisDetail"
                          sel_procedure="CW_SEL_CS80190_01_2_NOCACHE "
                          :filter_paras="[
                            this.slipNoOfCell2,
                            this.trackingTime,
                          ]"
                          :gridfilter="false"
                          :headertype="1"
                        />
                      </v-row>
                    </v-container>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </BaseDialog>
  </v-container>
</template>

<script>
export default {
  layout: "detault",
  middleware: "user",

  components: {},

  data: () => ({
    slipNoOfCell1: "",
    slipNoOfCell2: "",
    txtSlipNo1: "",
    txtSlipNo2: "",
    headerGrid: [],
    headerGridChild: [],
    showDetailDialog: false,
    trackingTime: 1,
    headerBaseGridViewHis: [],
    headerBaseGridViewHisDetail: [],
    selectedFromDate: "",
    selectedToDate: "",
  }),

  created() {
    this.initHeaderGrid();
    this.initHeaderGridChild();
    this.initHeaderGridHis();
    this.initHeaderGridHisDetail();
  },

  watch: {},

  computed: {
    gridHeight() {
      return 738;
    },
    gridHeightDetail() {
      return 720;
    },
    heightGridHis() {
      return 600;
    },
    heightGridHisDetail() {
      return 686;
    },
  },

  methods: {
    onSearchGridHisDetail() {
      this.$refs.baseGridViewHisDetail.loadData();
    },
    onCellClickGridHis({ data, rowType, column }) {
      this.slipNoOfCell2 = data.ROOT_SLIP_NO;
      this.trackingTime = data.TRACKING_TIMES;
      this.onSearchGridHisDetail();
    },
    onSearchHis() {
      setTimeout(() => {
       // this.drVSrrSplipNo2 = this.txtSlipNo2;
        this.$refs.baseGridViewHis.loadData();
      }, 10);
    },
    showDialogTrackingHis() {
      this.showDetailDialog = true;
      if (this.txtSlipNo1 == null) {
        this.txtSlipNo1 = "";
      }
      if (this.txtSlipNo1.length > 0) {
        this.txtSlipNo2 = this.txtSlipNo1;
      }
    },
    onSearchTracking() {
      this.$refs.dataGridView.loadData();
    },
    onCellClick({ data, rowType, column }) {
      this.slipNoOfCell1 = data.SLIP_NO;
      this.$refs.dataGridViewChild.loadData();
    },
    initHeaderGridHisDetail() {
      const arr = [
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_DATE",
          caption: this.$t("slip_date"),
          allowEditing: false,
          dataType: "date",
        },
      ];
      this.headerBaseGridViewHisDetail = arr;
    },
    initHeaderGridHis() {
      const arr = [
        {
          dataField: "ROOT_SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "ROOT_SLIP_DATE",
          caption: this.$t("slip_date"),
          allowEditing: false,
          dataType: "date",
        },
        {
          dataField: "TRACKING_TIMES",
          caption: this.$t("tracking_times"),
          allowEditing: false,
        },
      ];
      this.headerBaseGridViewHis = arr;
    },
    initHeaderGrid() {
      const arr = [
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_DATE",
          caption: this.$t("slip_date"),
          allowEditing: false,
          dataType: "date",
        },
        {
          dataField: "STORAGE_TYPE",
          caption: this.$t("storage_type"),
          allowEditing: false,
        },
        {
          dataField: "CONSIGNOR",
          caption: this.$t("consignor"),
          allowEditing: false,
        },
        {
          dataField: "RO_NO",
          caption: this.$t("ro_no"),
          allowEditing: false,
        },
      ];
      this.headerGrid = arr;
    },
    initHeaderGridChild() {
      const arr = [
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false,
        },
        {
          dataField: "PALLET_NO",
          caption: this.$t("pallete_no"),
          allowEditing: false,
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          allowEditing: false,
        },
        {
          dataField: "LOCATION_ID",
          caption: this.$t("location_id"),
          allowEditing: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "USED_BY",
          caption: this.$t("used_by"),
          allowEditing: false,
        },
      ];
      this.headerGridChild = arr;
    },
  },
};
</script>