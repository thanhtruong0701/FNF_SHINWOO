<template>
  <v-container fluid v-resize="onResize">
    <v-card>
      <v-row class="pa-2">
        <v-col md="5">
          <v-text-field
            clearable
            dense
            hide-details
            :label="$t('???')"
          ></v-text-field>
        </v-col>
        <v-col md="3">
          <BaseDatePicker
            :label="$t('form_date')"
            default
            v-model="form_date"
          />
        </v-col>
        <v-col md="3">
          <BaseDatePicker :label="$t('form_to')" default v-model="form_to" />
        </v-col>
        <v-col md="1" class="d-flex justify-end">
          <BaseButton icon_type="search" btn_type="icon" />
        </v-col>
      </v-row>
     <v-row>
      <v-col>
        <BaseGridView
          ref="gridview"
          :header="this.grid_set_data"
          :setting="true"
          :autoresize="false"
          :headertype="1"
          :height="limitHeight"
        />
      </v-col>
    </v-row>
    </v-card>
    
  </v-container>
</template>

<script>
import { Row } from 'jspdf-autotable';
export default {
  layout: "default",
  middleware: "user",

  components: {},

  data: () => ({
    grid_set_data: [],
    dlg_View: false,
    data: [
      {
        item: "Unit",
      },
    ],
  }),

  async created() {
    this.onSetHeader();
  },
  watch: {},
  async mounted() {
    this.fisrtRow();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.69; //1366x768
      } else {
        return this.windowHeight * 0.82; //1920x18/080
      }
    },
  },
  methods: {
    onDblClickCell() {
      this.dlg_View = true;
    },
    fisrtRow() {
      //   this.$refs.gridview.setDataSource(this.data);
    },
    onSetHeader() {
      this.grid_set_data = [
        {
          field: "item1",
          title: this.$t("spindle_no"),
          width: 90,
          alignment: "left",
          type: "text",
        },
         {
          field: "item2",
          title: this.$t("time"),
          width: 190,
          alignment: "left",
          type: "text",
        },
         {
          field: "item3",
          title: this.$t("switch_off_cause"),
          width: 200,
          alignment: "left",
          type: "text",
        },
         {
          field: "item4",
          title: this.$t("spindle_speed"),
          width: 180,
          alignment: "left",
          type: "text",
        },
         {
          field: "item5",
          title: this.$t("act_lenght"),
          width: 180,
          alignment: "left",
          type: "text",
        },
         {
          field: "item6",
          title: this.$t("act_value"),
          width: 180,
          alignment: "left",
          type: "text",
        },
      ];
    },
  },
};
</script>
